import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Store, Mail, Lock, EyeOff, Eye, ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Signup = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { plan, billingCycle } = location.state || {};

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Form State
    const [businessName, setBusinessName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showVerificationModal, setShowVerificationModal] = useState(false);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        setLoading(true);

        try {
            const { data: { user, session }, error: authError } = await supabase.auth.signUp({
                email,
                password,
            });

            if (authError) throw authError;

            if (user) {
                // Determine if we are logged in (session exists) or need email verification
                if (session) {
                    // Create minimal profile to persist business name
                    await supabase.from('profiles').upsert({
                        id: user.id,
                        business_name: businessName,
                        subscription_tier: 'starter',
                        // slug will be generated in Onboarding or trigger
                    });

                    navigate('/onboarding', { state: { businessName, plan, billingCycle } });
                } else {
                    // Email confirmation case
                    setShowVerificationModal(true);
                    setLoading(false);
                }
            }

        } catch (err: any) {
            setError(err.message || "Failed to create account");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            {/* Verification Modal */}
            {showVerificationModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-md rounded-[2rem] border-4 border-dark shadow-cartoon p-8 text-center relative animate-in zoom-in-95 duration-200">
                        <div className="w-20 h-20 bg-secondary mx-auto rounded-full border-4 border-dark flex items-center justify-center mb-6 shadow-cartoon-sm">
                            <Mail className="w-10 h-10 text-dark" />
                        </div>
                        <h3 className="font-display font-black text-3xl text-dark mb-4">Check your inbox!</h3>
                        <p className="text-gray-500 font-bold mb-8 text-lg leading-relaxed">
                            We've sent a verification link to <span className="text-dark">{email}</span>. Please verify your email to continue.
                        </p>

                        <div className="space-y-3">
                            <a
                                href="https://mail.google.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-full h-14 bg-dark text-white font-display font-black text-xl rounded-xl shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-0.5 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
                            >
                                <Mail className="w-5 h-5" /> Open Gmail
                            </a>
                            <button
                                onClick={() => setShowVerificationModal(false)}
                                className="w-full h-14 bg-gray-100 text-dark font-display font-black text-xl rounded-xl border-2 border-transparent hover:border-gray-300 hover:bg-gray-200 transition-all"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="w-full max-w-6xl bg-white rounded-[2.5rem] shadow-cartoon border-4 border-dark overflow-hidden flex flex-col lg:flex-row min-h-[700px]">
                {/* Left Brand Panel */}
                <div className="hidden lg:flex lg:w-5/12 bg-primary flex-col justify-between p-12 border-r-4 border-dark relative overflow-hidden">
                    <div className="z-10 flex items-center gap-3">
                        <div className="p-2 bg-dark rounded-xl rotate-3">
                            <Store className="text-white w-6 h-6" />
                        </div>
                        <span className="font-display font-black text-2xl text-dark">STAMPLY</span>
                    </div>

                    <div className="z-10 mt-12">
                        <h1 className="font-display font-black text-6xl text-dark leading-tight">
                            Grow Customer <br />
                            <span className="relative inline-block text-white">
                                Loyalty
                                <svg className="absolute -bottom-2 w-full h-3 text-secondary fill-current -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5 L 100 10 L 0 10 Z" />
                                </svg>
                            </span>
                            <br /> with Stamply
                        </h1>
                        <p className="mt-6 text-xl font-bold text-dark/80">Create your merchant account in seconds and start rewarding today!</p>
                    </div>

                    <div className="mt-8 bg-white/40 backdrop-blur-sm p-4 rounded-2xl border-2 border-dark inline-flex items-center gap-4">
                        <div className="flex -space-x-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-12 h-12 rounded-full border-2 border-dark bg-gray-200 overflow-hidden">
                                    <img src={`https://picsum.photos/100/100?random=${i + 10}`} alt="avatar" />
                                </div>
                            ))}
                            <div className="w-12 h-12 rounded-full border-2 border-dark bg-dark text-white flex items-center justify-center font-bold text-sm">+2k</div>
                        </div>
                        <div>
                            <p className="font-black font-display text-dark">Join the club!</p>
                            <p className="text-sm font-bold text-dark/70">2,000+ happy merchants</p>
                        </div>
                    </div>

                    {/* Decorative Blobs */}
                    <div className="absolute top-20 -right-20 w-64 h-64 bg-secondary rounded-full border-4 border-dark mix-blend-multiply opacity-50 blur-xl"></div>
                    <div className="absolute bottom-20 -left-20 w-80 h-80 bg-white rounded-full border-4 border-dark mix-blend-overlay opacity-30 blur-2xl"></div>
                </div>

                {/* Right Form Panel */}
                <div className="w-full lg:w-7/12 p-8 lg:p-16 bg-white relative overflow-y-auto">
                    <Link to="/" className="absolute top-8 right-8 text-gray-400 hover:text-dark font-bold">
                        ✕ Close
                    </Link>

                    <div className="max-w-md mx-auto">
                        <h2 className="text-4xl font-display font-black text-dark mb-2">Create Account</h2>
                        <p className="text-gray-500 font-bold mb-8">Get started with your free <span className="bg-secondary/30 px-2 py-0.5 rounded text-dark">7-day trial</span>.</p>

                        {error && <div className="mb-6 p-4 bg-red-100 text-red-500 font-bold rounded-xl border border-red-200">{error}</div>}

                        <form className="space-y-5" onSubmit={handleSignup}>
                            <div className="space-y-1">
                                <label className="font-bold text-dark ml-1">Business Name</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Store className="text-gray-400 group-focus-within:text-dark w-6 h-6" />
                                    </div>
                                    <input
                                        type="text"
                                        value={businessName}
                                        onChange={(e) => setBusinessName(e.target.value)}
                                        required
                                        className="block w-full pl-12 h-14 rounded-xl border-2 border-gray-200 bg-gray-50 font-bold text-dark focus:border-dark focus:ring-0 focus:bg-white focus:shadow-cartoon-sm transition-all"
                                        placeholder="e.g. Joe's Coffee"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="font-bold text-dark ml-1">Work Email</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="text-gray-400 group-focus-within:text-dark w-6 h-6" />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="block w-full pl-12 h-14 rounded-xl border-2 border-gray-200 bg-gray-50 font-bold text-dark focus:border-dark focus:ring-0 focus:bg-white focus:shadow-cartoon-sm transition-all"
                                        placeholder="name@business.com"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="font-bold text-dark ml-1">Password</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Lock className="text-gray-400 group-focus-within:text-dark w-6 h-6" />
                                        </div>
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            className="block w-full pl-12 pr-12 h-14 rounded-xl border-2 border-gray-200 bg-gray-50 font-bold text-dark focus:border-dark focus:ring-0 focus:bg-white focus:shadow-cartoon-sm transition-all"
                                            placeholder="Min 8 chars"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer text-gray-400 hover:text-dark bg-transparent border-none"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="font-bold text-dark ml-1">Confirm</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Lock className="text-gray-400 group-focus-within:text-dark w-6 h-6" />
                                        </div>
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                            className="block w-full pl-12 pr-12 h-14 rounded-xl border-2 border-gray-200 bg-gray-50 font-bold text-dark focus:border-dark focus:ring-0 focus:bg-white focus:shadow-cartoon-sm transition-all"
                                            placeholder="Repeat"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer text-gray-400 hover:text-dark bg-transparent border-none"
                                        >
                                            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 bg-secondary/10 p-4 rounded-xl border-2 border-transparent hover:border-secondary/30 transition-colors">
                                <div className="flex h-6 items-center">
                                    <input type="checkbox" className="w-5 h-5 rounded border-2 border-dark text-dark focus:ring-0 cursor-pointer" required />
                                </div>
                                <div className="text-sm leading-tight">
                                    <label className="font-bold text-gray-500">
                                        I agree to the <a href="#" className="text-dark hover:underline decoration-secondary decoration-4 underline-offset-2">Terms of Service</a> and <a href="#" className="text-dark hover:underline decoration-secondary decoration-4 underline-offset-2">Privacy Policy</a>.
                                    </label>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-14 bg-dark text-white font-display font-black text-xl rounded-xl shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-0.5 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-wait"
                            >
                                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>Sign Up Now <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" /></>}
                            </button>
                        </form>

                        <div className="mt-8 pt-6 border-t-2 border-gray-100 text-center">
                            <p className="font-bold text-gray-500">
                                Already a partner? <Link to="/login" className="text-dark hover:text-primary-dark underline decoration-4 decoration-primary underline-offset-2">Log In Here</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
