
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import {
    LayoutDashboard,
    QrCode,
    Palette,
    Gift,
    Settings,
    LogOut,
    CreditCard,
    ShieldCheck,
    UserPlus
} from 'lucide-react';
import { Logo } from './Logo';

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isActive = (path: string) => location.pathname === path;
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const [businessName, setBusinessName] = useState("Joe's Brew");

    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setIsAdmin(user.email === 'patelsirjanlf@gmail.com');
                const { data } = await supabase.from('profiles').select('business_name').eq('id', user.id).single();
                if (data?.business_name) setBusinessName(data.business_name);
            }
        };
        fetchProfile();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/login');
    };

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: QrCode, label: 'QR Scanner', path: '/qr' },
        { icon: Palette, label: 'Customization', path: '/customization' },
        { icon: Gift, label: 'Rewards', path: '/rewards' },
        { icon: CreditCard, label: 'Billing', path: '/billing' },
        { icon: Settings, label: 'Staff PIN', path: '/staff-pin' },
    ];

    return (
        <>
            {/* Logout Confirmation Modal */}
            {showLogoutConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-sm rounded-[2rem] border-4 border-dark shadow-cartoon p-8 text-center relative animate-in zoom-in-95 duration-200">
                        <div className="w-20 h-20 bg-red-100 mx-auto rounded-full border-4 border-dark flex items-center justify-center mb-6 shadow-cartoon-sm">
                            <LogOut className="w-10 h-10 text-red-500" />
                        </div>
                        <h3 className="font-display font-black text-2xl text-dark mb-2">Log Out?</h3>
                        <p className="text-gray-500 font-bold mb-8">Are you sure you want to sign out?</p>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowLogoutConfirm(false)}
                                className="flex-1 h-12 bg-gray-100 text-dark font-display font-black text-lg rounded-xl border-2 border-transparent hover:border-gray-300 hover:bg-gray-200 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleLogout}
                                className="flex-1 h-12 bg-dark text-white font-display font-black text-lg rounded-xl shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-0.5 active:translate-y-1 active:shadow-none transition-all"
                            >
                                Log Out
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <aside className="w-20 md:w-72 bg-card border-r-4 border-dark flex flex-col h-full z-20 flex-shrink-0">
                <div className="p-6 flex items-center justify-center md:justify-start gap-3">
                    <div className="relative group cursor-pointer">
                        <Logo />
                    </div>
                    <span className="hidden md:block font-display font-black text-2xl tracking-wide">STAMPLY</span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-3 overflow-y-auto scrollbar-hide">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all duration-200 group ${isActive(item.path)
                                ? 'bg-primary border-dark shadow-cartoon-sm'
                                : 'border-transparent hover:bg-secondary/30 hover:border-dark text-gray-500 hover:text-dark'
                                }`}
                        >
                            <item.icon className={`w-6 h-6 stroke-[2.5px] ${isActive(item.path) ? 'text-dark' : 'group-hover:text-dark'}`} />
                            <span className={`hidden md:block font-bold text-lg ${isActive(item.path) ? 'text-dark' : 'group-hover:text-dark'}`}>
                                {item.label}
                            </span>
                        </Link>
                    ))}

                    {isAdmin && (
                        <div className="pt-4 mt-4 border-t-2 border-dark/10 space-y-3">
                            <p className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest hidden md:block">Admin Panel</p>
                            <Link
                                to="/admin/dashboard"
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all duration-200 group ${isActive('/admin/dashboard')
                                    ? 'bg-primary border-dark shadow-cartoon-sm'
                                    : 'border-transparent hover:bg-secondary/30 hover:border-dark text-gray-500 hover:text-dark'
                                    }`}
                            >
                                <ShieldCheck className={`w-6 h-6 stroke-[2.5px] ${isActive('/admin/dashboard') ? 'text-dark' : 'group-hover:text-dark'}`} />
                                <span className={`hidden md:block font-bold text-lg ${isActive('/admin/dashboard') ? 'text-dark' : 'group-hover:text-dark'}`}>
                                    All Merchants
                                </span>
                            </Link>
                            <Link
                                to="/admin/merchants/add"
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all duration-200 group ${isActive('/admin/merchants/add')
                                    ? 'bg-primary border-dark shadow-cartoon-sm'
                                    : 'border-transparent hover:bg-secondary/30 hover:border-dark text-gray-500 hover:text-dark'
                                    }`}
                            >
                                <UserPlus className={`w-6 h-6 stroke-[2.5px] ${isActive('/admin/merchants/add') ? 'text-dark' : 'group-hover:text-dark'}`} />
                                <span className={`hidden md:block font-bold text-lg ${isActive('/admin/merchants/add') ? 'text-dark' : 'group-hover:text-dark'}`}>
                                    Add Merchant
                                </span>
                            </Link>
                        </div>
                    )}
                </nav>

                <div className="p-4 border-t-2 border-gray-100 mt-auto">
                    <button
                        onClick={() => setShowLogoutConfirm(true)}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors text-left"
                    >
                        <LogOut className="w-6 h-6" />
                        <span className="hidden md:block font-bold">Log Out</span>
                    </button>

                    <div className="mt-4 flex items-center gap-3 p-3 bg-gray-50 rounded-xl border-2 border-dark shadow-cartoon-sm">
                        <div className="w-10 h-10 rounded-full bg-secondary border-2 border-dark flex items-center justify-center font-black">
                            {businessName.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="hidden md:block overflow-hidden">
                            <p className="font-bold text-sm truncate">{businessName}</p>
                            <p className="text-xs text-gray-500 font-bold uppercase">Merchant</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
