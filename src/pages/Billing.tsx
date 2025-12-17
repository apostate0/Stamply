import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Zap, Check, CreditCard, Calendar } from 'lucide-react';

const Billing = () => {
    const [subscription, setSubscription] = useState<string>("free");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSubscription = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data } = await supabase
                .from('profiles')
                .select('subscription_tier')
                .eq('id', user.id)
                .single();

            if (data) setSubscription(data.subscription_tier || "free");
            // setLoading(false);
        };
        fetchSubscription();
    }, []);

    const plans = [
        {
            id: 'starter',
            name: 'Starter',
            price: '$29',
            period: '/mo',
            features: ['Up to 500 customers', 'Basic Analytics', 'Email Support'],
            active: subscription === 'starter',
            color: 'bg-white'
        },
        {
            id: 'growth',
            name: 'Growth',
            price: '$49',
            period: '/mo',
            features: ['Unlimited customers', 'Advanced Analytics', 'Priority Support', 'Custom Branding'],
            active: subscription === 'growth',
            color: 'bg-secondary'
        }
    ];

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <h1 className="text-4xl font-display font-black text-dark mb-2">Subscription & Billing</h1>
            <p className="text-gray-500 font-bold mb-8">Manage your plan and payment details.</p>

            {/* Current Status */}
            <div className="bg-dark text-white rounded-[2.5rem] p-8 mb-12 shadow-cartoon relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="bg-secondary text-dark text-xs font-black uppercase tracking-widest px-3 py-1 rounded-lg border border-white/20">
                            Current Status
                        </span>
                        <span className="flex items-center gap-2 font-bold text-green-400">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                            Active
                        </span>
                    </div>
                    <h2 className="text-4xl font-display font-black mb-2 capitalize">{subscription} Plan</h2>
                    <div className="flex items-center gap-2 text-gray-400 font-bold">
                        <Calendar className="w-4 h-4" />
                        <span>Renews on Dec 24, 2025</span>
                    </div>
                </div>

                <div className="flex gap-4 relative z-10 w-full md:w-auto">
                    <button className="flex-1 md:flex-none bg-white/10 hover:bg-white/20 text-white border-2 border-white/20 px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
                        <CreditCard className="w-5 h-5" />
                        Manage Payment Method
                    </button>
                </div>

                {/* Decor */}
                <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-white/5 to-transparent skew-x-12 pointer-events-none"></div>
                <Zap className="absolute -bottom-12 -left-4 w-48 h-48 text-white/5 rotate-12 pointer-events-none" />
            </div>

            {/* Plans Grid */}
            <h3 className="text-2xl font-display font-black text-dark mb-6">Available Plans</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {plans.map((plan) => (
                    <div key={plan.id} className={`rounded-[2.5rem] border-[3px] border-dark p-8 shadow-cartoon relative ${plan.active ? 'order-first' : ''} ${plan.color}`}>
                        {plan.active && (
                            <div className="absolute -top-4 left-8 bg-dark text-white px-4 py-1 rounded-full font-bold text-sm border-2 border-white shadow-sm">
                                Current Plan
                            </div>
                        )}

                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-2xl font-display font-black text-dark">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mt-1">
                                    <span className="text-4xl font-black text-dark">{plan.price}</span>
                                    <span className="text-gray-500 font-bold">{plan.period}</span>
                                </div>
                            </div>
                            <div className={`w-12 h-12 rounded-full border-[3px] border-dark flex items-center justify-center ${plan.active ? 'bg-primary' : 'bg-gray-100'}`}>
                                <Zap className="w-6 h-6 text-dark" />
                            </div>
                        </div>

                        <ul className="space-y-4 mb-8">
                            {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 font-bold text-dark/80">
                                    <div className="w-6 h-6 rounded-full bg-green-100 border-2 border-green-200 flex items-center justify-center">
                                        <Check className="w-4 h-4 text-green-700" />
                                    </div>
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button
                            disabled={plan.active}
                            className={`w-full py-4 rounded-xl font-display font-black text-lg border-[3px] border-dark transition-all ${plan.active
                                ? 'bg-dark/5 text-dark/50 cursor-default border-dark/10 shadow-none'
                                : 'bg-primary text-dark shadow-cartoon hover:translate-y-0.5 hover:shadow-cartoon-sm active:translate-y-1 active:shadow-none'
                                }`}
                        >
                            {plan.active ? 'Current Plan' : 'Switch Plan'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Billing;
