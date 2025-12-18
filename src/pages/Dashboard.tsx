import { useState, useEffect } from 'react';
import { Zap, TrendingUp, Calendar, Gift, Coffee, X, QrCode, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

const StatCard = ({ title, value, icon: Icon, colorClass, subtext, subicon: SubIcon, chart }: any) => (
    <div className={`p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border-[3px] border-dark shadow-cartoon hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden bg-white ${colorClass}`}>
        <div className="flex justify-between items-start mb-4 relative z-10">
            <div>
                <p className="font-bold text-[10px] md:text-sm uppercase tracking-wider text-dark/70 bg-white/50 px-2 py-1 rounded inline-block mb-2">{title}</p>
                <h3 className="text-3xl md:text-5xl font-display font-black text-dark">{value}</h3>
            </div>
            <div className="bg-white/50 p-2 md:p-3 rounded-lg md:rounded-xl border-2 border-dark/20 transform rotate-6">
                <Icon className="w-5 h-5 md:w-8 md:h-8 text-dark" />
            </div>
        </div>

        <div className="relative z-10">
            {subtext && (
                <div className="inline-flex items-center bg-dark/10 px-3 py-1 rounded-lg border border-dark/10">
                    {SubIcon && <SubIcon className="w-4 h-4 mr-2" />}
                    <span className="font-bold text-sm text-dark">{subtext}</span>
                </div>
            )}
            {chart && (
                <div className="mt-2">
                    <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>Goal: 1,200</span>
                    </div>
                    <div className="w-full bg-gray-100 h-4 rounded-full border-2 border-dark/20 overflow-hidden">
                        <div className="bg-secondary h-full border-r-2 border-dark w-[65%]"></div>
                    </div>
                </div>
            )}
        </div>

        {/* Decorative Background Icon */}
        <Icon className="absolute -bottom-4 -right-4 w-32 h-32 text-dark opacity-5 transform -rotate-12 pointer-events-none" />
    </div>
);

const Dashboard = () => {
    const [showWelcome, setShowWelcome] = useState(() => {
        return !localStorage.getItem('dashboard_welcome_dismissed');
    });
    const [stats, setStats] = useState({
        totalStamps: 0,
        activeCustomers: 0,
        rewardsRedeemed: 0,
        visitsToday: 0
    });
    const [recentActivity, setRecentActivity] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [businessName, setBusinessName] = useState("Merchant");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) return;

                // 0. Fetch Business Name
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('business_name')
                    .eq('id', user.id)
                    .single();

                if (profile) {
                    setBusinessName(profile.business_name || "Merchant");
                }

                // 1. Total Stamps & Redeemed from Transactions
                const { data: txns, error } = await supabase
                    .from('transactions')
                    .select(`
                        id,
                        type,
                        created_at,
                        staff_pins ( staff_name ),
                        customer_cards ( customer_device_id )
                    `)
                    .eq('merchant_id', user.id)
                    .order('created_at', { ascending: false })
                    .limit(10);

                if (error) throw error;

                // Fix: Fetch counts separately for stats to be accurate
                const { count: totalStampsCount } = await supabase.from('transactions').select('*', { count: 'exact', head: true }).eq('merchant_id', user.id).eq('type', 'stamp');
                const { count: redeemedCount } = await supabase.from('transactions').select('*', { count: 'exact', head: true }).eq('merchant_id', user.id).eq('type', 'redeem');

                // 2. Active Customers
                const { count: customersCount } = await supabase
                    .from('customer_cards')
                    .select('*', { count: 'exact', head: true })
                    .eq('merchant_id', user.id);

                // 3. Visits Today
                const today = new Date().toISOString().split('T')[0];
                // For accurate today count we need a better query or just accept the limited list approximation if traffic is low, 
                // BUT for "remove hardcoded" we should try to be real. 
                // Let's filter the filtered list? No, that's only 10.
                // Let's do a separate query for today stats or just use the count from above if we fetched all? 
                // Fetching ALL transactions might be heavy. 
                // Query for today:
                const { count: todayCount } = await supabase
                    .from('transactions')
                    .select('*', { count: 'exact', head: true })
                    .eq('merchant_id', user.id)
                    .gte('created_at', today + "T00:00:00");

                setStats({
                    totalStamps: totalStampsCount || 0,
                    activeCustomers: customersCount || 0,
                    rewardsRedeemed: redeemedCount || 0,
                    visitsToday: todayCount || 0
                });

                setRecentActivity(txns || []);
            } catch (error) {
                console.error("Error fetching stats:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);
    return (
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-10 gap-2 md:gap-4">
                <div>
                    <h1 className="text-2xl md:text-4xl font-display font-black text-dark flex items-center gap-2">
                        Hey {businessName.split(' ')[0]}! <span className="animate-bounce">👋</span>
                    </h1>
                    <p className="text-gray-500 font-bold mt-1 text-sm md:text-base">Let's make some customers happy today!</p>
                </div>
            </header>

            {/* Stats Grid */}
            <section className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 mb-8 md:mb-12">
                <StatCard
                    title="Today"
                    value={loading ? "..." : stats.visitsToday}
                    icon={Zap}
                    colorClass="bg-primary"
                    subtext={loading ? "Loading..." : "Today"}
                    subicon={TrendingUp}
                />
                <StatCard
                    title="Total"
                    value={loading ? "..." : stats.totalStamps}
                    icon={Calendar}
                    colorClass="bg-white border-dashed"
                />
                <StatCard
                    title="Rewards"
                    value={loading ? "..." : stats.rewardsRedeemed}
                    icon={Gift}
                    colorClass="bg-white col-span-2 md:col-span-1"
                    subtext="Lifetime"
                    subicon={Coffee}
                />
            </section>

            {/* Activity Section */}
            <section className="bg-white rounded-[2.5rem] border-[3px] border-dark shadow-cartoon overflow-hidden">
                <div className="p-6 border-b-[3px] border-gray-100 flex justify-between items-center bg-gray-50">
                    <h3 className="text-xl font-display font-black text-dark flex items-center gap-2">
                        Recent Activity
                    </h3>
                    <button className="text-sm font-bold bg-white border-2 border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-100 transition-colors">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white border-b-2 border-gray-100">
                            <tr>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-wider">Customer</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-wider">Action</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-wider">Time</th>
                                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-wider">Staff</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-gray-100">
                            {recentActivity.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-gray-400 font-bold">
                                        No activity yet. Scan a QR code to get started!
                                    </td>
                                </tr>
                            ) : (
                                recentActivity.map((row) => (
                                    <tr key={row.id} className="hover:bg-surface/30 transition-colors group cursor-default">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className={`h-10 w-10 rounded-full bg-gray-200 border-2 border-dark flex items-center justify-center font-black text-xs group-hover:scale-110 transition-transform`}>
                                                    ?
                                                </div>
                                                <div className="ml-3 font-bold text-dark">
                                                    Customer <span className="text-gray-400 text-xs">{(row.customer_cards?.customer_device_id || 'UNKNOWN').substring(0, 6)}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-black rounded-lg border-2 ${row.type === 'stamp' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-purple-100 text-purple-800 border-purple-200'}`}>
                                                {row.type === 'stamp' ? '+1 Stamp' : 'Reward Redeemed'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-500">
                                            {new Date(row.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-500">
                                            {row.staff_pins?.staff_name || 'Staff'}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
            {/* First-Time Dashboard Overlay (One-Time) */}
            {showWelcome && (
                <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-lg rounded-t-[2.5rem] md:rounded-[2.5rem] border-t-4 md:border-[4px] border-dark shadow-cartoon p-8 pb-12 md:pb-8 relative animate-in slide-in-from-bottom-10 md:zoom-in-95 duration-500">
                        <button
                            onClick={() => {
                                setShowWelcome(false);
                                localStorage.setItem('dashboard_welcome_dismissed', 'true');
                            }}
                            className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
                        >
                            <X className="w-6 h-6 text-dark" />
                        </button>

                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-primary rounded-2xl border-[3px] border-dark flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#000] rotate-3">
                                <QrCode className="w-8 h-8 md:w-10 md:h-10 text-dark" />
                            </div>

                            <h2 className="text-2xl md:text-3xl font-display font-black text-dark mb-2">You're ready to start!</h2>
                            <p className="text-gray-500 font-bold mb-8 text-base md:text-lg">
                                Print your QR code and give your first stamp today to verify everything works.
                            </p>

                            <button
                                onClick={() => window.location.href = '/qr'}
                                className="w-full py-4 bg-dark text-white font-display font-black text-lg md:text-xl rounded-xl shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-0.5 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
                            >
                                <QrCode className="w-6 h-6" /> Go to QR Setup
                            </button>

                            <button
                                onClick={() => {
                                    setShowWelcome(false);
                                    localStorage.setItem('dashboard_welcome_dismissed', 'true');
                                }}
                                className="mt-6 font-black text-gray-400 hover:text-dark flex items-center gap-1 uppercase text-xs tracking-widest"
                            >
                                I'll do this later <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
