import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Star, LogIn, Eye, EyeOff, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Login = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;

            // Check if user has completed onboarding
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('business_name')
                    .eq('id', user.id)
                    .single();

                if (!profile?.business_name) {
                    navigate('/onboarding');
                } else {
                    navigate('/dashboard');
                }
            }
        } catch (err: any) {
            setError(err.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-5xl bg-white rounded-[2rem] shadow-cartoon border-4 border-dark overflow-hidden flex flex-col md:flex-row min-h-[600px]">
                {/* Left Side (Decorative) */}
                <div className="hidden md:flex md:w-1/2 bg-primary flex-col items-center justify-center p-12 relative overflow-hidden border-r-4 border-dark">
                    <div className="absolute w-64 h-64 bg-white/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="relative z-10 text-center">
                        <div className="mb-6 transform hover:scale-105 transition-transform duration-300 inline-block bg-white p-4 rounded-[2rem] border-4 border-dark shadow-cartoon">
                            <div className="w-32 h-32 bg-secondary rounded-2xl flex items-center justify-center border-2 border-dark">
                                <Star className="w-16 h-16 text-dark fill-current" />
                            </div>
                        </div>
                        <h2 className="font-display font-black text-4xl text-dark mb-2 tracking-wide">Welcome Back!</h2>
                        <p className="text-dark/80 font-bold text-lg">Manage your digital punch cards and delight your customers.</p>
                    </div>
                </div>

                {/* Right Side (Form) */}
                <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white relative">
                    <Link to="/" className="absolute top-8 left-8 text-gray-400 hover:text-dark font-bold flex items-center gap-2">
                        ← Back
                    </Link>

                    <div className="mb-10 mt-8 md:mt-0">
                        <h1 className="font-display font-black text-4xl text-dark mb-2">Merchant Login</h1>
                        <p className="text-gray-500 font-bold">Please enter your details to access your dashboard.</p>
                        {error && <div className="mt-4 p-3 bg-red-100 text-red-500 font-bold rounded-xl text-sm">{error}</div>}
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="group">
                            <label className="block text-sm font-black text-dark mb-2 ml-1">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="text-gray-400 w-5 h-5" />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="block w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-secondary focus:ring-0 focus:bg-white rounded-2xl text-dark font-bold shadow-inner placeholder-gray-300 transition-all"
                                    placeholder="merchant@stamply.com"
                                />
                            </div>
                        </div>

                        <div className="group">
                            <div className="flex justify-between items-center mb-2 ml-1">
                                <label className="block text-sm font-black text-dark">Password</label>
                                <a href="#" className="text-sm font-bold text-secondary hover:underline decoration-wavy decoration-2 text-dark">Forgot?</a>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="text-gray-400 w-5 h-5" />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="block w-full pl-12 pr-12 py-4 bg-gray-50 border-2 border-transparent focus:border-secondary focus:ring-0 focus:bg-white rounded-2xl text-dark font-bold shadow-inner placeholder-gray-300 transition-all"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-dark cursor-pointer bg-transparent border-none"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center py-4 px-4 bg-dark text-white font-display font-black text-xl rounded-2xl shadow-cartoon hover:shadow-cartoon-hover hover:-translate-y-1 active:translate-y-0 active:shadow-none transition-all duration-150 border-2 border-dark disabled:opacity-70 disabled:cursor-wait"
                        >
                            {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <>Log In <LogIn className="ml-2 w-5 h-5" /></>}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-gray-500 font-bold">
                            Don't have an account yet?
                            <Link to="/signup" className="text-primary-dark font-black hover:underline decoration-2 decoration-wavy ml-1">Register your store</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
