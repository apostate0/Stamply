import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { getDeviceId } from '../../utils/identity';
import { Loader2, Star, Coffee, AlertCircle, Plus, X } from 'lucide-react';

const CustomerCard = () => {
    const { slug } = useParams<{ slug: string }>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Data State
    const [merchant, setMerchant] = useState<any>(null);
    const [card, setCard] = useState<any>(null);
    const [deviceFingerprint, setDeviceFingerprint] = useState<string>("");

    // Modals
    const [showPinModal, setShowPinModal] = useState(false);
    const [pin, setPin] = useState("");
    const [pinError, setPinError] = useState("");
    const [isStamping, setIsStamping] = useState(false);

    const [showEmailModal, setShowEmailModal] = useState(false);
    const [email, setEmail] = useState("");
    const [isSavingEmail, setIsSavingEmail] = useState(false);

    useEffect(() => {
        const initCard = async () => {
            if (!slug) return;

            try {
                // 1. Get Device Identity
                const finalId = getDeviceId();
                setDeviceFingerprint(finalId);

                // 2. Fetch Merchant Profile by Slug
                const { data: merchantData, error: merchantError } = await supabase
                    .from('profiles')
                    .select('id, business_name, logo_url, custom_text, card_background_color, card_background_image_url, subscription_expires_at')
                    .eq('slug', slug)
                    .single();

                if (merchantError || !merchantData) throw new Error("Merchant not found");

                // Check Subscription
                if (merchantData.subscription_expires_at && new Date(merchantData.subscription_expires_at) < new Date()) {
                    throw new Error("This loyalty card is inactive (Subscription Expired).");
                }

                // 2b. Fetch Latest Reward Rules
                const { data: rules } = await supabase
                    .from('reward_rules')
                    .select('stamps_required, reward_description')
                    .eq('merchant_id', merchantData.id)
                    .eq('is_active', true)
                    .order('created_at', { ascending: false });

                // Add the rules to the merchant object for the rest of the component
                const fullMerchantData = {
                    ...merchantData,
                    reward_rules: rules || []
                };
                setMerchant(fullMerchantData);

                // 3. Fetch or Create Card
                const { data: existingCard, error: cardError } = await supabase
                    .from('customer_cards')
                    .select('*')
                    .eq('merchant_id', merchantData.id)
                    .eq('customer_device_id', finalId)
                    .maybeSingle();

                if (cardError) throw cardError;

                if (existingCard) {
                    setCard(existingCard);
                } else {
                    // Create new anonymous card
                    const { data: newCard, error: createError } = await supabase
                        .from('customer_cards')
                        .insert({
                            merchant_id: merchantData.id,
                            customer_device_id: finalId,
                            stamps_current: 0
                        })
                        .select()
                        .single();

                    if (createError) throw createError;
                    setCard(newCard);
                }

            } catch (err: any) {
                console.error("Error loading card:", err);
                setError(err.message || "Could not load loyalty card. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        initCard();
    }, [slug]);

    const handleAddStamp = async () => {
        if (!pin || pin.length < 4) {
            setPinError("Please enter a valid PIN");
            return;
        }
        setIsStamping(true);
        setPinError("");

        try {
            const { data, error } = await supabase.rpc('add_stamp', {
                p_merchant_id: merchant.id,
                p_customer_device_id: deviceFingerprint,
                p_pin_attempt: pin
            });

            if (error) throw error;
            if (!data.success) throw new Error(data.message || "Failed to add stamp");

            // Update local state
            setCard((prev: any) => ({
                ...prev,
                stamps_current: data.new_balance,
                stamps_lifetime: (prev.stamps_lifetime || 0) + 1
            }));

            setPin("");
            setShowPinModal(false);
            // Optional: Success animation/sound here
        } catch (err: any) {
            setPinError(err.message || "Incorrect PIN");
        } finally {
            setIsStamping(false);
        }
    };

    const handleSaveEmail = async () => {
        if (!email.includes('@')) return;
        setIsSavingEmail(true);
        try {
            const { error } = await supabase
                .from('customer_cards')
                .update({ email: email })
                .eq('id', card.id);

            if (error) throw error;
            setShowEmailModal(false);
            // Hide the prompt in future
            setCard((prev: any) => ({ ...prev, email: email }));
        } catch (err) {
            console.error(err);
        } finally {
            setIsSavingEmail(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-surface-light flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-dark" />
            </div>
        );
    }

    if (error || !merchant) {
        return (
            <div className="min-h-screen bg-surface-light flex flex-col items-center justify-center p-4 text-center">
                <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                <h1 className="text-2xl font-black font-display text-dark mb-2">Oops!</h1>
                <p className="text-gray-500 font-bold">{error || "Merchant not found"}</p>
            </div>
        );
    }

    const rule = merchant.reward_rules?.[0] || { stamps_required: 10, reward_description: 'Free Item' };

    return (
        <div className="min-h-screen bg-surface-light p-4 flex flex-col items-center relative">
            {/* Header */}
            <div className="w-full max-w-md mt-6 mb-8 text-center flex flex-col items-center">
                {merchant.logo_url ? (
                    <img
                        src={merchant.logo_url}
                        alt={merchant.business_name}
                        className="w-20 h-20 rounded-full border-4 border-dark object-cover shadow-cartoon-sm mb-4"
                    />
                ) : (
                    <div className="w-20 h-20 rounded-full border-4 border-dark bg-primary flex items-center justify-center shadow-cartoon-sm mb-4">
                        <span className="font-display font-black text-2xl text-dark">{merchant.business_name ? merchant.business_name.charAt(0) : '?'}</span>
                    </div>
                )}
                <h1 className="text-3xl font-display font-black text-dark">{merchant.business_name}</h1>
                <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">{merchant.custom_text || "Loyalty Card"}</p>
            </div>

            {/* Card UI */}
            <div
                className="w-full max-w-md bg-white rounded-[2.5rem] p-6 shadow-cartoon border-[3px] border-dark relative overflow-hidden mb-8 transition-all duration-300"
                style={{
                    backgroundColor: merchant.card_background_color || '#ffffff',
                    backgroundImage: merchant.card_background_image_url ? `url(${merchant.card_background_image_url})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            >
                <div className="absolute top-0 left-0 w-full h-2 bg-dark/10"></div>

                <div className="flex justify-between items-center mb-6">
                    <div className="bg-secondary/20 text-secondary-dark px-3 py-1 rounded-full text-xs font-black border border-secondary uppercase tracking-wide">
                        Member
                    </div>
                    <div className="text-right">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Progress</p>
                        <p className="text-2xl font-black font-display text-dark">{card.stamps_current} / {rule.stamps_required}</p>
                    </div>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-8">
                    {Array.from({ length: rule.stamps_required }).map((_, i) => (
                        <div
                            key={i}
                            className={`aspect-square rounded-full flex items-center justify-center border-2 transition-all ${i < card.stamps_current
                                ? 'bg-secondary border-dark shadow-[2px_2px_0px_0px_#000]'
                                : 'bg-gray-50 border-gray-200'
                                }`}
                        >
                            {i < card.stamps_current && <Star className="w-5 h-5 text-dark fill-white animate-bounce-short" />}
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <p className="text-sm font-bold text-gray-400 mb-1">Current Reward Goal</p>
                    <p className="text-lg font-black text-dark flex items-center justify-center gap-2">
                        <Coffee className="w-5 h-5" />
                        {rule.reward_description}
                    </p>
                </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 w-full max-w-md">
                <button
                    onClick={() => setShowPinModal(true)}
                    className="w-full py-4 bg-primary text-dark font-display font-black text-xl rounded-2xl border-[3px] border-dark shadow-cartoon hover:translate-y-1 hover:shadow-cartoon-sm transition-all flex items-center justify-center gap-2"
                >
                    <Plus className="w-6 h-6 border-2 border-dark rounded-full" />
                    Add Stamp
                </button>

                {/* Passive Recovery Prompt */}
                {card.stamps_current > 2 && !card.email && (
                    <div className="text-center animate-fade-in-up mt-2">
                        <p className="text-sm font-bold text-gray-400 mb-2">Don't lose your stamps!</p>
                        <button
                            onClick={() => setShowEmailModal(true)}
                            className="text-dark font-black underline hover:text-secondary transition-colors"
                        >
                            Add email to save progress
                        </button>
                    </div>
                )}
            </div>

            <p className="mt-auto mb-4 text-xs font-bold text-gray-300">Powered by Stamply ID: {deviceFingerprint.slice(0, 8)}</p>

            {/* PIN Modal */}
            {showPinModal && (
                <div className="fixed inset-0 bg-dark/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-xs rounded-3xl p-6 border-[3px] border-dark shadow-cartoon animate-pop-in">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-display font-black text-xl text-dark">Staff Access</h3>
                            <button onClick={() => setShowPinModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <p className="text-sm font-bold text-gray-500 mb-4">Ask staff to enter PIN to add stamp.</p>

                        <input
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            placeholder="0000"
                            value={pin}
                            onChange={(e) => setPin(e.target.value)}
                            className="w-full text-center text-3xl font-black font-display tracking-widest py-4 border-[3px] border-dark rounded-xl mb-4 focus:ring-0 focus:border-secondary transition-colors"
                        />

                        {pinError && <p className="text-red-500 font-bold text-sm text-center mb-4">{pinError}</p>}

                        <button
                            onClick={handleAddStamp}
                            disabled={isStamping}
                            className="w-full py-4 bg-secondary text-dark font-display font-black text-lg rounded-xl border-[3px] border-dark shadow-[4px_4px_0px_0px_#000] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000] active:translate-y-[4px] active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isStamping ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : 'Confirm Stamp'}
                        </button>
                    </div>
                </div>
            )}

            {/* Email Modal */}
            {showEmailModal && (
                <div className="fixed inset-0 bg-dark/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-xs rounded-3xl p-6 border-[3px] border-dark shadow-cartoon animate-pop-in">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-display font-black text-xl text-dark">Save Progress</h3>
                            <button onClick={() => setShowEmailModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <p className="text-sm font-bold text-gray-500 mb-4">Enter email to recover stamps if you lose your phone.</p>

                        <input
                            type="email"
                            placeholder="you@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full text-lg font-bold py-3 px-4 border-[3px] border-dark rounded-xl mb-4 focus:ring-0 focus:border-secondary transition-colors"
                        />

                        <button
                            onClick={handleSaveEmail}
                            disabled={isSavingEmail}
                            className="w-full py-4 bg-primary text-dark font-display font-black text-lg rounded-xl border-[3px] border-dark shadow-[4px_4px_0px_0px_#000] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000] active:translate-y-[4px] active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSavingEmail ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : 'Save Securely'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomerCard;
