
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    QrCode,
    Palette,
    Gift,
    Menu,
    X,
    LogOut,
    CreditCard,
    Settings
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Logo } from './Logo';

export const MobileNav = () => {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [businessName, setBusinessName] = useState("Merchant");

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                const { data } = await supabase.from('profiles').select('business_name').eq('id', user.id).single();
                if (data?.business_name) setBusinessName(data.business_name);
            }
        };
        fetchProfile();
    }, []);

    const navItems = [
        { icon: LayoutDashboard, label: 'Home', path: '/dashboard' },
        { icon: QrCode, label: 'Scanner', path: '/qr' },
        { icon: Palette, label: 'Design', path: '/customization' },
        { icon: Gift, label: 'Rewards', path: '/rewards' },
    ];

    const moreItems = [
        { icon: CreditCard, label: 'Billing', path: '/billing' },
        { icon: Settings, label: 'Staff PINs', path: '/staff-pin' },
    ];

    const handleLogout = async () => {
        await supabase.auth.signOut();
        window.location.href = '/login';
    };

    return (
        <>
            {/* Mobile Top Bar */}
            <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b-2 border-dark z-40 px-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Logo />
                    <span className="font-display font-black text-xl tracking-tight">STAMPLY</span>
                </div>
                <div
                    className="w-10 h-10 rounded-full bg-secondary border-2 border-dark flex items-center justify-center font-black text-xs shadow-cartoon-sm cursor-pointer"
                    onClick={() => setIsMenuOpen(true)}
                >
                    {businessName.substring(0, 2).toUpperCase()}
                </div>
            </div>

            {/* Mobile Bottom Bar */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-white border-t-4 border-dark z-40 px-2 flex items-center justify-around pb-2">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all ${isActive(item.path)
                            ? 'text-dark'
                            : 'text-gray-400'
                            }`}
                    >
                        <div className={`p-2 rounded-lg transition-all ${isActive(item.path) ? 'bg-primary border-2 border-dark shadow-cartoon-ssm' : ''
                            }`}>
                            <item.icon className={`w-6 h-6 ${isActive(item.path) ? 'stroke-[3px]' : 'stroke-2'}`} />
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-tighter ${isActive(item.path) ? 'text-dark' : 'text-gray-400'}`}>
                            {item.label}
                        </span>
                    </Link>
                ))}
                <button
                    onClick={() => setIsMenuOpen(true)}
                    className="flex flex-col items-center gap-1 px-3 py-2 text-gray-400"
                >
                    <div className="p-2">
                        <Menu className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-tighter italic">More</span>
                </button>
            </nav>

            {/* Mobile Menu Overlay (Drawer) */}
            <div className={`fixed inset-0 z-50 transition-all duration-300 ${isMenuOpen ? 'visible' : 'invisible'}`}>
                <div
                    className={`absolute inset-0 bg-dark/60 backdrop-blur-sm transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setIsMenuOpen(false)}
                />
                <div className={`absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-white border-l-4 border-dark transform transition-transform duration-300 ease-out p-6 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="font-display font-black text-2xl">Menu</h2>
                        <button onClick={() => setIsMenuOpen(false)} className="p-2 rounded-full bg-gray-100 border-2 border-dark shadow-cartoon-sm">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border-2 border-dark shadow-cartoon-sm mb-8">
                        <div className="w-14 h-14 rounded-full bg-secondary border-2 border-dark flex items-center justify-center font-black text-xl">
                            {businessName.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                            <p className="font-display font-black text-lg leading-tight">{businessName}</p>
                            <p className="text-gray-500 font-bold text-xs uppercase">Administrator</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2">Manage Store</p>
                        {moreItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsMenuOpen(false)}
                                className={`flex items-center gap-4 p-4 rounded-xl border-2 font-bold transition-all ${isActive(item.path)
                                    ? 'bg-primary border-dark shadow-cartoon-sm text-dark'
                                    : 'border-transparent text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <item.icon className="w-6 h-6" />
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </div>

                    <div className="absolute bottom-8 left-6 right-6">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center justify-center gap-3 p-4 bg-red-50 text-red-600 font-black rounded-xl border-2 border-red-100 hover:bg-red-100 hover:border-red-200 transition-all"
                        >
                            <LogOut className="w-6 h-6" />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};
