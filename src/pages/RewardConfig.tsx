import { useState, useEffect } from 'react';
import { Minus, Plus, Edit2, Save, Gift, CheckCircle, Star, Loader2, Coffee } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

const RewardConfig = () => {
    const [stamps, setStamps] = useState(9);
    const [activeTab, setActiveTab] = useState<'settings' | 'preview'>('settings');
    const [rewardName, setRewardName] = useState('1 Free Coffee');
    const [partialRedemption, setPartialRedemption] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [businessName, setBusinessName] = useState('My Business');
    const [cardColor, setCardColor] = useState('#ffffff');
    const [cardImage, setCardImage] = useState<string | null>(null);
    const [logoUrl, setLogoUrl] = useState<string | null>(null);
    const [ruleId, setRuleId] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) return;

                // Fetch Profile
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('business_name, logo_url, card_background_color, card_background_image_url')
                    .eq('id', user.id)
                    .single();

                if (profile) {
                    setBusinessName(profile.business_name);
                    setLogoUrl(profile.logo_url);
                    setCardColor(profile.card_background_color || '#ffffff');
                    setCardImage(profile.card_background_image_url);
                }

                // Fetch Rules (Take newest if multiple exist)
                const { data: rules } = await supabase
                    .from('reward_rules')
                    .select('*')
                    .eq('merchant_id', user.id)
                    .order('created_at', { ascending: false });

                const rule = rules?.[0];

                if (rule) {
                    setRuleId(rule.id);
                    setStamps(rule.stamps_required);
                    setRewardName(rule.reward_description);
                    if ('allow_partial_redemption' in rule) {
                        setPartialRedemption(rule.allow_partial_redemption);
                    }
                }
            } catch (err) {
                console.error('Error fetching rules:', err);
                toast.error('Failed to load rules');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error('Not authenticated');

            const { data: savedRule, error } = await supabase
                .from('reward_rules')
                .upsert({
                    id: ruleId || undefined,
                    merchant_id: user.id,
                    stamps_required: stamps,
                    reward_description: rewardName,
                })
                .select()
                .single();

            if (error) throw error;
            if (savedRule) setRuleId(savedRule.id);
            toast.success('Reward rules saved successfully!');
        } catch (err: any) {
            console.error('Error saving rules:', err);
            toast.error(err.message || 'Failed to save rules');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
            <header className="mb-8">
                <h1 className="text-3xl md:text-5xl font-display font-black text-dark mb-2">Configure Rewards</h1>
                <p className="text-lg md:text-xl text-gray-500 font-bold">Set the rules for your digital loyalty program.</p>
            </header>

            {/* Mobile Tab Switcher */}
            <div className="flex lg:hidden bg-white p-2 rounded-2xl border-[3px] border-dark shadow-cartoon-sm mb-8">
                <button
                    onClick={() => setActiveTab('settings')}
                    className={`flex-1 py-3 font-display font-black text-sm rounded-xl transition-all ${activeTab === 'settings' ? 'bg-primary text-dark border-2 border-dark shadow-cartoon-ssm' : 'text-gray-400'
                        }`}
                >
                    Settings
                </button>
                <button
                    onClick={() => setActiveTab('preview')}
                    className={`flex-1 py-3 font-display font-black text-sm rounded-xl transition-all ${activeTab === 'preview' ? 'bg-secondary text-dark border-2 border-dark shadow-cartoon-ssm' : 'text-gray-400'
                        }`}
                >
                    Card Preview
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
                {/* Form Section */}
                <div className={`lg:col-span-7 space-y-8 ${activeTab === 'settings' ? 'block' : 'hidden lg:block'}`}>
                    <div className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-cartoon border-[3px] border-dark relative overflow-hidden">
                        <form className="space-y-10 relative z-10" onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
                            <div>
                                <label className="block font-display font-black text-2xl mb-4 text-dark flex items-center gap-3">
                                    <div className="w-10 h-10 bg-secondary rounded-full border-2 border-dark flex items-center justify-center text-dark">
                                        <CheckCircle className="w-5 h-5" />
                                    </div>
                                    Stamps Required
                                </label>
                                <p className="text-base text-gray-500 mb-6 font-bold">How many stamps to earn a reward?</p>

                                <div className="flex items-center gap-6">
                                    <button
                                        type="button"
                                        onClick={() => setStamps(Math.max(1, stamps - 1))}
                                        className="w-16 h-16 rounded-full bg-gray-100 border-[3px] border-transparent hover:border-dark hover:bg-secondary flex items-center justify-center transition-all text-dark active:scale-95"
                                    >
                                        <Minus className="w-8 h-8 stroke-[3px]" />
                                    </button>
                                    <div className="relative">
                                        <div className="w-28 h-20 flex items-center justify-center text-4xl font-display font-black border-[3px] border-dark rounded-3xl bg-white shadow-cartoon-sm">
                                            {stamps}
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setStamps(stamps + 1)}
                                        className="w-16 h-16 rounded-full bg-gray-100 border-[3px] border-transparent hover:border-dark hover:bg-primary flex items-center justify-center transition-all text-dark active:scale-95"
                                    >
                                        <Plus className="w-8 h-8 stroke-[3px]" />
                                    </button>
                                </div>
                            </div>

                            <div className="w-full h-1 bg-gray-100 border-t-2 border-dashed border-gray-300"></div>

                            <div>
                                <label className="block font-display font-black text-2xl mb-4 text-dark flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary rounded-full border-2 border-dark flex items-center justify-center text-dark">
                                        <Gift className="w-5 h-5" />
                                    </div>
                                    Reward Description
                                </label>
                                <div className="relative group">
                                    <input
                                        type="text"
                                        value={rewardName}
                                        onChange={(e) => setRewardName(e.target.value)}
                                        maxLength={25}
                                        className="w-full pl-6 pr-14 py-5 text-xl font-bold font-display border-[3px] border-dark rounded-3xl focus:ring-0 focus:shadow-cartoon-sm transition-all"
                                    />
                                    <Edit2 className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                                </div>
                                <p className="text-sm text-gray-500 mt-3 font-bold pl-2">Keep it short! (max 25 chars)</p>
                            </div>

                            <div className="bg-gray-50 p-6 rounded-3xl border-[3px] border-transparent hover:border-secondary transition-colors">
                                <div className="flex items-center justify-between cursor-pointer" onClick={() => setPartialRedemption(!partialRedemption)}>
                                    <div>
                                        <p className="font-display font-bold text-lg text-dark">Partial Redemption</p>
                                        <p className="text-sm text-gray-500 font-bold">Use stamps before filling card?</p>
                                    </div>
                                    <div className={`w-16 h-9 rounded-full border-[3px] border-dark relative transition-colors ${partialRedemption ? 'bg-primary' : 'bg-gray-200'}`}>
                                        <div className={`absolute top-0.5 w-7 h-7 bg-white border-2 border-dark rounded-full transition-transform ${partialRedemption ? 'left-[calc(100%-1.8rem)]' : 'left-0.5'}`}></div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="flex-1 bg-dark text-white font-display font-black text-xl py-5 rounded-2xl border-2 border-dark shadow-cartoon hover:shadow-cartoon-hover hover:-translate-y-1 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                                >
                                    {saving ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Save className="w-6 h-6" /> Save Rules</>}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => window.location.reload()}
                                    className="flex-1 bg-white text-dark border-[3px] border-dark font-display font-black text-xl py-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-none hover:translate-y-0.5 transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Mobile Preview Section */}
                <div className={`${activeTab === 'preview' ? 'flex' : 'hidden lg:flex'} lg:col-span-5 justify-center sticky top-10`}>
                    <div className="relative w-[340px] rotate-2 transition-transform hover:rotate-1 duration-500">
                        <div className="bg-white p-3 rounded-[3rem] shadow-2xl border-[4px] border-dark relative z-10">
                            <div className="bg-gray-50 h-full rounded-[2.5rem] overflow-hidden relative aspect-[9/19] border-2 border-dark flex flex-col">
                                {/* App Header Mockup */}
                                <div className="p-4 flex justify-between items-center bg-white border-b-2 border-gray-100">
                                    <div className="w-10 h-2 bg-gray-100 rounded-full"></div>
                                    <div className="w-6 h-6 rounded-full bg-gray-100"></div>
                                </div>

                                {/* Phone Content */}
                                <div className="p-4 flex-1 flex flex-col items-center justify-center">
                                    <div className="w-full text-center mb-4">
                                        {logoUrl ? (
                                            <img src={logoUrl} className="w-16 h-16 rounded-full border-2 border-dark object-cover shadow-cartoon-sm mx-auto mb-2" alt="Logo" />
                                        ) : (
                                            <div className="w-16 h-16 rounded-full border-2 border-dark bg-primary flex items-center justify-center shadow-cartoon-sm mx-auto mb-2">
                                                <span className="font-display font-black text-xl text-dark">{businessName ? businessName.charAt(0) : '?'}</span>
                                            </div>
                                        )}
                                        <h3 className="font-display font-black text-xl text-dark leading-tight">{businessName}</h3>
                                        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Loyalty Card</p>
                                    </div>

                                    {/* Card Preview (Matches Card.tsx) */}
                                    <div
                                        className="w-full bg-white rounded-[1.5rem] p-4 shadow-cartoon border-[2px] border-dark relative overflow-hidden mb-4"
                                        style={{
                                            backgroundColor: cardColor,
                                            backgroundImage: cardImage ? `url(${cardImage})` : 'none',
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }}
                                    >
                                        <div className="flex justify-between items-center mb-4">
                                            <div className="bg-secondary/20 text-secondary-dark px-2 py-0.5 rounded-full text-[8px] font-black border border-secondary uppercase tracking-tight">
                                                Member
                                            </div>
                                            <p className="text-[10px] font-black font-display text-dark">1 / {stamps}</p>
                                        </div>

                                        <div className="grid grid-cols-4 gap-2 mb-4">
                                            {Array.from({ length: stamps }).map((_, i) => (
                                                <div
                                                    key={i}
                                                    className={`aspect-square rounded-full flex items-center justify-center border-2 transition-all ${i < 1
                                                        ? 'bg-secondary border-dark shadow-[1px_1px_0px_0px_#000]'
                                                        : 'bg-white/80 border-gray-200'
                                                        }`}
                                                >
                                                    {i < 1 && <Star className="w-3 h-3 text-dark fill-white" />}
                                                </div>
                                            ))}
                                        </div>

                                        <div className="text-center">
                                            <p className="text-[8px] font-bold text-gray-400 mb-0.5 uppercase">Current Reward Goal</p>
                                            <p className="text-[10px] font-black text-dark flex items-center justify-center gap-1">
                                                <Coffee className="w-3 h-3" />
                                                {rewardName}
                                            </p>
                                        </div>
                                    </div>

                                    <button className="w-full bg-primary text-dark py-3 rounded-xl font-black font-display text-sm border-2 border-dark shadow-[0px_3px_0px_0px_#373B4D] uppercase">
                                        Add Stamp
                                    </button>
                                </div>

                                {/* App Nav Mockup */}
                                <div className="bg-white p-3 border-t-2 border-dark flex justify-around">
                                    <div className="w-4 h-4 bg-gray-100 rounded-lg"></div>
                                    <div className="w-4 h-4 bg-primary rounded-lg border-2 border-dark"></div>
                                    <div className="w-4 h-4 bg-gray-100 rounded-lg"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RewardConfig;
