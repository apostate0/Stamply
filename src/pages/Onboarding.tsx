import { useState, useEffect, type ChangeEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Camera, Coffee, Shield, Check, ArrowRight, Loader2, CreditCard, ArrowLeft } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';
import { Logo } from '../components/Logo';

const STRIPE_LINKS = {
    starter: {
        monthly: 'https://buy.stripe.com/test_3cI9AS9dEfyC9wQ4vBg7e03',
        annual: 'https://buy.stripe.com/test_28E14m89A72624o0flg7e04',
        triannual: 'https://buy.stripe.com/test_eVq14m2PggCG8sM3rxg7e05'
    },
    growth: {
        monthly: 'https://buy.stripe.com/test_14A28q3TkfyC6kEd27g7e00',
        annual: 'https://buy.stripe.com/test_28EeVcfC2gCGgZibY3g7e01',
        triannual: 'https://buy.stripe.com/test_fZu28qblMcmqaAU8LRg7e02'
    }
};

const PRICING = {
    starter: {
        monthly: { price: "500", period: "/mo", billed: "Billed monthly", savings: null, badge: null, total: "NPR 500" },
        annual: { price: "417", period: "/mo", billed: "NPR 5000 billed yearly", savings: "Save NPR 1000/yr", badge: "Pay for 10, get 12", total: "NPR 5000" },
        triannual: { price: "333", period: "/mo", billed: "NPR 12000 / 3 years", savings: "Save NPR 6000", badge: "Best Value", total: "NPR 12000" }
    },
    growth: {
        monthly: { price: "1000", period: "/mo", billed: "Billed monthly", savings: null, badge: null, total: "NPR 1000" },
        annual: { price: "833", period: "/mo", billed: "NPR 10000 billed yearly", savings: "Save NPR 2000/yr", badge: "2 months free", total: "NPR 10000" },
        triannual: { price: "694", period: "/mo", billed: "NPR 25000 / 3 years", savings: "Save NPR 11000", badge: "Lock in price", total: "NPR 25000" }
    }
};

const Onboarding = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Helper to get initial state from localStorage or defaults
    const getInitialState = <T,>(key: string, savedValue: T | undefined, defaultValue: T): T => {
        const stored = localStorage.getItem(`onboarding_${key}`);
        if (stored) {
            try { return JSON.parse(stored); } catch (e) { console.error("Error parsing stored state", e); }
        }
        return savedValue !== undefined ? savedValue : defaultValue;
    };

    const [step, setStep] = useState(() => getInitialState('step', undefined, 1));

    // Identity
    const [businessName, setBusinessName] = useState(() => getInitialState('businessName', location.state?.businessName, ""));
    const [logoPreview, setLogoPreview] = useState<string | null>(() => getInitialState('logoPreview', undefined, null));
    const [logoFile, setLogoFile] = useState<File | null>(null);

    // Rewards
    const [rewardRule, setRewardRule] = useState(() => getInitialState('rewardRule', undefined, 9));

    // Security
    const [staffPin, setStaffPin] = useState(() => getInitialState('staffPin', undefined, ''));

    // Checkout
    const [selectedPlan, setSelectedPlan] = useState<'starter' | 'growth'>(() => getInitialState('selectedPlan', location.state?.plan, 'starter'));
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual' | 'triannual'>(() => getInitialState('billingCycle', location.state?.billingCycle, 'annual'));

    // Persist state effects
    useEffect(() => {
        localStorage.setItem('onboarding_step', JSON.stringify(step));
        localStorage.setItem('onboarding_businessName', JSON.stringify(businessName));
        if (logoPreview) localStorage.setItem('onboarding_logoPreview', JSON.stringify(logoPreview));
        localStorage.setItem('onboarding_rewardRule', JSON.stringify(rewardRule));
        localStorage.setItem('onboarding_staffPin', JSON.stringify(staffPin));
        localStorage.setItem('onboarding_selectedPlan', JSON.stringify(selectedPlan));
        localStorage.setItem('onboarding_billingCycle', JSON.stringify(billingCycle));
    }, [step, businessName, logoPreview, rewardRule, staffPin, selectedPlan, billingCycle]);

    useEffect(() => {
        const checkInvitation = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                const { data: invitation } = await supabase
                    .from('admin_invitations')
                    .select('*')
                    .eq('email', user.email)
                    .eq('status', 'pending')
                    .maybeSingle();

                if (invitation) {
                    setBusinessName(invitation.business_name);
                    // Pre-fill business name from admin invite
                    toast.success('Admin invitation found! Your subscription will be auto-activated.');
                }
            }
        };
        checkInvitation();
    }, []);


    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);

    const generateSlug = (name: string) => {
        return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + '-' + Math.floor(Math.random() * 1000);
    };

    const handleFinish = async () => {
        setIsSaving(true);
        setSaveError(null);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("No user found");

            // 0. Check for Admin Invitation
            const { data: invitation } = await supabase
                .from('admin_invitations')
                .select('*')
                .eq('email', user.email)
                .eq('status', 'pending')
                .maybeSingle();

            let subscriptionExpiry = null;
            if (invitation) {
                subscriptionExpiry = invitation.subscription_expires_at;
            }

            // 1. Upload Logo if exists
            let logoUrl = null;
            if (logoFile) {
                const fileExt = logoFile.name.split('.').pop();
                const fileName = `${user.id}/${Math.random()}.${fileExt}`;
                const { error: uploadError } = await supabase.storage
                    .from('logos')
                    .upload(fileName, logoFile);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from('logos')
                    .getPublicUrl(fileName);
                logoUrl = publicUrl;
            }

            // 2. Create Profile
            const finalSlug = invitation?.slug || generateSlug(businessName);
            const { error: profileError } = await supabase.from('profiles').upsert({
                id: user.id,
                business_name: businessName,
                slug: finalSlug,
                logo_url: logoUrl,
                subscription_tier: selectedPlan,
                subscription_expires_at: subscriptionExpiry
            });
            if (profileError) throw profileError;

            // 2. Create Reward Rule
            const { error: ruleError } = await supabase.from('reward_rules').insert({
                merchant_id: user.id,
                stamps_required: rewardRule,
                reward_description: `Buy ${rewardRule}, Get 1 Free`,
                is_active: true
            });
            if (ruleError) throw ruleError;

            // 3. Create Staff PIN
            const { error: pinError } = await supabase.from('staff_pins').insert({
                merchant_id: user.id,
                pin_code: staffPin,
                staff_name: 'Initial Staff'
            });
            if (pinError) throw pinError;

            // 4. Handle redirection or finish
            if (invitation) {
                await supabase.from('admin_invitations').update({ status: 'claimed' }).eq('id', invitation.id);

                // Clear onboarding storage
                Object.keys(localStorage).forEach(key => {
                    if (key.startsWith('onboarding_')) localStorage.removeItem(key);
                });

                toast.success('Profile created successfully! Subscription active.');
                navigate('/dashboard');
                return;
            }

            // 4. Redirect to Stripe Payment Link
            const baseUrl = STRIPE_LINKS[selectedPlan][billingCycle];
            const checkoutUrl = `${baseUrl}?client_reference_id=${user.id}&prefilled_email=${encodeURIComponent(user.email || '')}`;

            // Clear onboarding storage on success
            Object.keys(localStorage).forEach(key => {
                if (key.startsWith('onboarding_')) localStorage.removeItem(key);
            });

            window.location.href = checkoutUrl;

        } catch (error: any) {
            console.error('Error saving onboarding data:', error);
            setSaveError(error.message || "Failed to save data. Please try again.");
            setIsSaving(false);
        }
    };

    const nextStep = () => {
        if (step < 4) setStep(step + 1);
        else handleFinish();
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setLogoFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };


    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header / Progress */}
            <header className="px-8 py-6 flex justify-between items-center max-w-4xl mx-auto w-full">
                <div className="flex items-center gap-3">
                    <Logo className="scale-75" />
                    <span className="font-display font-black text-xl text-dark">STAMPLY</span>
                </div>
                <div className="font-bold text-gray-400 text-sm">
                    Step <span className="text-dark">{step}</span> of 4
                </div>
            </header>

            <div className="flex-1 flex items-center justify-center p-4 pb-20">
                <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 md:gap-12 items-start">

                    {/* Left Column: Input */}
                    <div>
                        {step === 1 && (
                            <div className="space-y-6 animate-in slide-in-from-left duration-300">
                                <div>
                                    <h1 className="text-4xl font-display font-black text-dark mb-2">Let's personalize your card</h1>
                                    <p className="text-gray-500 font-bold text-lg">Make it unmistakably yours in seconds.</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <label className="font-bold text-dark ml-1">Business Name</label>
                                        <div className="relative group">
                                            <input
                                                type="text"
                                                value={businessName}
                                                onChange={(e) => setBusinessName(e.target.value)}
                                                className="block w-full px-4 h-14 rounded-xl border-2 border-gray-200 bg-white font-bold text-dark focus:border-dark focus:ring-0 shadow-sm focus:shadow-cartoon-sm transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="font-bold text-dark ml-1">Logo (Optional)</label>
                                        <div className="relative group">
                                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-white hover:bg-gray-50 hover:border-dark transition-all">
                                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                    <Camera className="w-8 h-8 text-gray-400 mb-2" />
                                                    <p className="text-sm text-gray-500 font-bold">Click to upload or drag and drop</p>
                                                </div>
                                                <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-6 animate-in slide-in-from-left duration-300">
                                <div>
                                    <h1 className="text-4xl font-display font-black text-dark mb-2">How do they earn rewards?</h1>
                                    <p className="text-gray-500 font-bold text-lg">Define the rule for your stamp card.</p>
                                </div>

                                <div className="grid grid-cols-1 gap-4">
                                    {[5, 8, 9].map((count) => (
                                        <button
                                            key={count}
                                            onClick={() => setRewardRule(count)}
                                            className={`p-4 rounded-xl border-2 text-left flex items-center gap-4 transition-all w-full ${rewardRule === count ? 'bg-secondary/20 border-secondary shadow-cartoon-sm' : 'bg-white border-gray-200 hover:border-dark'}`}
                                        >
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 border-dark ${rewardRule === count ? 'bg-secondary text-dark' : 'bg-gray-100 text-gray-400'}`}>
                                                <Coffee className="w-5 h-5 fill-current" />
                                            </div>
                                            <div>
                                                <p className="font-black font-display text-lg text-dark">Buy {count}, Get 1 Free</p>
                                                <p className="text-sm font-bold text-gray-500">Popular for coffee & quick service</p>
                                            </div>
                                            {rewardRule === count && <Check className="ml-auto w-6 h-6 text-dark" />}
                                        </button>
                                    ))}

                                    <div
                                        onClick={() => {
                                            // Focus input if clicked
                                            const input = document.getElementById('custom-stamps') as HTMLInputElement;
                                            if (input) input.focus();
                                        }}
                                        className={`p-4 rounded-xl border-2 text-left transition-all w-full cursor-pointer ${![5, 8, 9].includes(rewardRule) ? 'bg-secondary/20 border-secondary shadow-cartoon-sm' : 'bg-white border-gray-200 hover:border-dark'}`}>
                                        <div className="flex items-center gap-4 mb-2">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 border-dark ${![5, 8, 9].includes(rewardRule) ? 'bg-secondary text-dark' : 'bg-gray-100 text-gray-400'}`}>
                                                <span className="font-black text-lg">?</span>
                                            </div>
                                            <p className="font-black font-display text-lg text-dark">Custom Amount</p>
                                            {![5, 8, 9].includes(rewardRule) && <Check className="ml-auto w-6 h-6 text-dark" />}
                                        </div>
                                        <div className="pl-14">
                                            <input
                                                id="custom-stamps"
                                                type="number"
                                                value={![5, 8, 9].includes(rewardRule) ? rewardRule : ''}
                                                onChange={(e) => setRewardRule(parseInt(e.target.value) || 0)}
                                                placeholder="Enter number of stamps"
                                                className="w-full border-2 border-gray-200 rounded-lg p-2 font-bold text-dark focus:border-dark focus:ring-0"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-6 animate-in slide-in-from-left duration-300">
                                <div>
                                    <h1 className="text-4xl font-display font-black text-dark mb-2">Protect your stamps</h1>
                                    <p className="text-gray-500 font-bold text-lg">Set a simple 4-digit PIN for your staff.</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <label className="font-bold text-dark ml-1">Staff PIN</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Shield className="text-gray-400 w-6 h-6" />
                                            </div>
                                            <input
                                                type="text"
                                                maxLength={4}
                                                value={staffPin}
                                                onChange={(e) => setStaffPin(e.target.value.replace(/\D/g, ''))}
                                                className="block w-full pl-12 h-14 rounded-xl border-2 border-gray-200 bg-white font-bold text-dark text-2xl tracking-widest focus:border-dark focus:ring-0 shadow-sm focus:shadow-cartoon-sm transition-all"
                                                placeholder="0000"
                                            />
                                        </div>
                                        <p className="text-sm font-bold text-gray-400 ml-1">Takes &lt; 3 seconds during checkout.</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 4 && (
                            <div className="space-y-6 animate-in slide-in-from-left duration-300">
                                <div>
                                    <h1 className="text-4xl font-display font-black text-dark mb-2">Checkout</h1>
                                    <p className="text-gray-500 font-bold text-lg">Finalize your plan to start.</p>
                                </div>

                                <div className="space-y-6">
                                    {/* Plan Selection Toggles */}
                                    <div className="flex gap-4">
                                        {(['starter', 'growth'] as const).map(p => (
                                            <button
                                                key={p}
                                                onClick={() => setSelectedPlan(p)}
                                                className={`flex-1 py-4 px-2 rounded-xl border-2 transition-all relative ${selectedPlan === p
                                                    ? 'bg-white border-dark shadow-cartoon-sm'
                                                    : 'bg-gray-50 border-gray-200 text-gray-400 hover:border-dark hover:text-dark'
                                                    }`}
                                            >
                                                {p === 'growth' && (
                                                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-dark text-[10px] font-black uppercase px-2 py-0.5 rounded-full border border-dark shadow-sm whitespace-nowrap">
                                                        Most Popular
                                                    </span>
                                                )}
                                                <span className="font-display font-black uppercase text-lg tracking-wide">{p}</span>
                                            </button>
                                        ))}
                                    </div>

                                    <div className="flex gap-2 p-1 bg-gray-100 rounded-xl relative z-10">
                                        {(['monthly', 'annual', 'triannual'] as const).map(c => (
                                            <button
                                                key={c}
                                                onClick={() => setBillingCycle(c)}
                                                className={`flex-1 py-2 rounded-lg font-black uppercase text-xs sm:text-sm transition-all relative ${billingCycle === c ? 'bg-white text-dark shadow-sm' : 'text-gray-400 hover:text-dark'}`}
                                            >
                                                {c}
                                                {c === 'annual' && <span className="absolute -top-3 -right-1 bg-green-400 text-dark text-[10px] px-1.5 py-0.5 rounded-full border border-dark transform rotate-3 hidden sm:inline-block">Save 17%</span>}
                                                {c === 'triannual' && <span className="absolute -top-3 -right-1 bg-secondary text-dark text-[10px] px-1.5 py-0.5 rounded-full border border-dark transform -rotate-3 hidden sm:inline-block">Best Value</span>}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Order Summary */}
                                    <div className="bg-white p-6 rounded-2xl border-2 border-dark shadow-cartoon-sm">
                                        <div className="flex justify-between items-start mb-4 pb-4 border-b-2 border-gray-100">
                                            <div>
                                                <h3 className="font-display font-black text-2xl text-dark capitalize">{selectedPlan} Plan</h3>
                                                <p className="text-gray-400 font-bold capitalize">{PRICING[selectedPlan][billingCycle].billed}</p>
                                                {PRICING[selectedPlan][billingCycle].badge && (
                                                    <span className="inline-block mt-1 bg-green-100 text-green-700 text-xs font-black px-2 py-0.5 rounded-md border border-green-200">
                                                        {PRICING[selectedPlan][billingCycle].badge}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="text-right">
                                                <div className="flex items-baseline gap-1 justify-end">
                                                    <p className="font-display font-black text-3xl text-dark">NPR {PRICING[selectedPlan][billingCycle].price}</p>
                                                    <span className="text-gray-400 font-bold">{PRICING[selectedPlan][billingCycle].period}</span>
                                                </div>
                                                {PRICING[selectedPlan][billingCycle].savings && (
                                                    <p className="text-xs font-black text-accent bg-dark/5 px-2 py-0.5 rounded inline-block mt-1">
                                                        {PRICING[selectedPlan][billingCycle].savings}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2 mb-6">
                                            <div className="flex justify-between text-sm font-bold text-gray-500">
                                                <span>Subtotal</span>
                                                <span>--</span>
                                            </div>
                                            <div className="flex justify-between text-sm font-bold text-gray-500">
                                                <span>Tax</span>
                                                <span>--</span>
                                            </div>
                                        </div>

                                        <div className="flex justify-between items-center pt-4 border-t-2 border-dashed border-gray-200">
                                            <span className="font-black text-dark text-lg">Total due today</span>
                                            <span className="font-black text-dark text-xl">
                                                {PRICING[selectedPlan][billingCycle].total}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Features List */}
                                    <div className="bg-gray-50 p-5 rounded-2xl border-2 border-gray-100">
                                        <h4 className="font-display font-black text-lg text-dark mb-4">What's included in {selectedPlan}:</h4>
                                        <div className="space-y-3">
                                            {(selectedPlan === 'starter' ? [
                                                "Single location",
                                                "1–2 stamp cards",
                                                "Unlimited users",
                                                "Staff PIN stamping",
                                                "Basic analytics"
                                            ] : [
                                                "Everything in Starter",
                                                "Multiple stamp cards",
                                                "Wallet integration",
                                                "Birthday Club (email)",
                                                "Lapsed customer stats"
                                            ]).map((feature, i) => (
                                                <div key={i} className="flex items-center gap-3 text-gray-600 font-bold text-sm">
                                                    <div className="w-6 h-6 rounded-lg bg-secondary flex items-center justify-center border-2 border-dark shadow-[1px_1px_0px_0px_#000]">
                                                        <Check className="w-3.5 h-3.5 text-dark" strokeWidth={3} />
                                                    </div>
                                                    {feature}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 bg-blue-50 p-4 rounded-xl border border-blue-100 text-blue-700">
                                        <CreditCard className="w-5 h-5 flex-shrink-0" />
                                        <p className="text-xs font-bold">You will be redirected to Stripe to securely complete your payment.</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Footer Controls */}
                        <div className="mt-10 flex items-center justify-between pt-6 border-t-2 border-gray-200">
                            <div>
                                {step > 1 && (
                                    <button
                                        onClick={prevStep}
                                        disabled={isSaving}
                                        className="text-gray-400 font-bold hover:text-dark flex items-center gap-2 px-2 disabled:opacity-50"
                                    >
                                        <ArrowLeft className="w-5 h-5" /> Back
                                    </button>
                                )}
                            </div>
                            <button
                                onClick={nextStep}
                                disabled={isSaving || (step === 1 && !businessName) || (step === 3 && staffPin.length < 4)}
                                className="px-8 py-3 bg-dark text-white font-display font-black text-lg rounded-xl shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-0.5 active:translate-y-1 active:shadow-none transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : (step === 4 ? 'Proceed to Payment' : 'Next Step')}
                                {!isSaving && <ArrowRight className="w-5 h-5" />}
                            </button>
                        </div>
                        {saveError && <p className="text-red-500 font-bold mt-4 text-center">{saveError}</p>}
                    </div>

                    {/* Right Column: Preview */}
                    <div className="hidden md:block relative top-10">
                        <div className="sticky top-20">
                            <div className="relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl">
                                <div className="w-[148px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute"></div>
                                <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
                                <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
                                <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
                                <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
                                <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white flex flex-col relative">
                                    {/* Phone Content */}
                                    <div className="flex-1 overflow-y-auto bg-gray-50 scrollbar-hide py-8">
                                        <div className="flex flex-col items-center justify-center p-4">
                                            <div className="w-full text-center mb-6">
                                                {logoPreview ? (
                                                    <img src={logoPreview} className="w-16 h-16 rounded-full border-2 border-dark object-cover shadow-cartoon-sm mx-auto mb-2" alt="Logo" />
                                                ) : (
                                                    <div className="w-16 h-16 rounded-full border-2 border-dark bg-primary flex items-center justify-center shadow-cartoon-sm mx-auto mb-2">
                                                        <span className="font-display font-black text-xl text-dark">{businessName ? businessName.charAt(0) : '?'}</span>
                                                    </div>
                                                )}
                                                <h3 className="font-display font-black text-xl text-dark leading-tight">{businessName || "Your Business"}</h3>
                                                <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Loyalty Card</p>
                                            </div>

                                            {/* Card Preview (Matches Card.tsx) */}
                                            <div
                                                className="w-full bg-white rounded-[1.5rem] p-4 shadow-cartoon border-[2px] border-dark relative overflow-hidden mb-6"
                                            >
                                                <div className="flex justify-between items-center mb-4">
                                                    <div className="bg-secondary/20 text-secondary-dark px-2 py-0.5 rounded-full text-[8px] font-black border border-secondary uppercase tracking-tight">
                                                        Member
                                                    </div>
                                                    <p className="text-[10px] font-black font-display text-dark">0 / {rewardRule}</p>
                                                </div>

                                                <div className="grid grid-cols-4 gap-2 mb-4">
                                                    {Array.from({ length: rewardRule }).map((_, i) => (
                                                        <div
                                                            key={i}
                                                            className={`aspect-square rounded-full flex items-center justify-center border-2 bg-white/80 border-gray-200 transition-all`}
                                                        >
                                                            {/* Empty stamps for new card */}
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="text-center">
                                                    <p className="text-[8px] font-bold text-gray-400 mb-0.5 uppercase">Current Reward Goal</p>
                                                    <p className="text-[10px] font-black text-dark flex items-center justify-center gap-1">
                                                        <Coffee className="w-3 h-3" />
                                                        Reward Item
                                                    </p>
                                                </div>
                                            </div>

                                            <button className="w-full bg-primary text-dark py-3 rounded-xl font-black font-display text-sm border-2 border-dark shadow-[0px_3px_0px_0px_#373B4D] uppercase">
                                                Add Stamp
                                            </button>
                                        </div>

                                        <div className="p-4 space-y-3 mt-4">
                                            {[
                                                { id: 1, text: "Visit us today" },
                                                { id: 2, text: "Get your stamp!" }
                                            ].map((item) => (
                                                <div key={item.id} className="bg-white p-3 rounded-xl border-2 border-dark/5 flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-dark font-black border-2 border-dark/10 text-xs text-center">{item.id}</div>
                                                    <p className="text-[11px] font-bold text-dark">{item.text}</p>
                                                </div>
                                            ))}
                                        </div>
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
        </div>
    );
};

export default Onboarding;
