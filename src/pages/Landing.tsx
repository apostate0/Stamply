import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Star, Zap, Rocket, PlayCircle, Heart, Coffee, Utensils, Scissors, Dumbbell,
    Timer, BarChart3, Flame, Check, Trash2, ThumbsUp, MessageCircle, Menu, X
} from 'lucide-react';

const Landing = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual' | 'triannual'>('annual');

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const pricing = {
        starter: {
            monthly: { price: "29.99", period: "/mo", billed: "Billed monthly", savings: null, badge: null },
            annual: { price: "24.92", period: "/mo", billed: "$299 billed yearly", savings: "Save $60.88/yr", badge: "Pay for 10, get 12" },
            triannual: { price: "22.19", period: "/mo", billed: "$799 / 3 years", savings: "Save $280.64", badge: "Best Value" }
        },
        growth: {
            monthly: { price: "49.99", period: "/mo", billed: "Billed monthly", savings: null, badge: null },
            annual: { price: "41.58", period: "/mo", billed: "$499 billed yearly", savings: "Save $100.88/yr", badge: "2 months free" },
            triannual: { price: "36.08", period: "/mo", billed: "$1,299 / 3 years", savings: "Save $500.64", badge: "Lock in price" }
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-text-main dark:text-white font-body antialiased overflow-x-hidden selection:bg-accent selection:text-black">
            <div className="fixed inset-0 pointer-events-none z-0 bg-pattern-dots"></div>

            <div className="relative flex flex-col min-h-screen w-full z-10">
                <header className="sticky top-6 z-50 w-full px-4">
                    <div className="max-w-[1100px] mx-auto bg-surface-light dark:bg-surface-dark border-[3px] border-black rounded-full shadow-cartoon transition-transform hover:-translate-y-1 duration-300">
                        <div className="flex items-center justify-between h-20 px-8">
                            <div className="flex items-center gap-3 cursor-pointer group">
                                <div className="text-text-main size-12 flex items-center justify-center bg-primary rounded-full border-[3px] border-black group-hover:rotate-12 transition-transform duration-300 shadow-[2px_2px_0px_0px_#000]">
                                    <Star className="w-8 h-8 text-black fill-transparent" />
                                </div>
                                <h2 className="text-text-main dark:text-white text-3xl font-display font-black tracking-tight transform group-hover:scale-105 transition-transform">STAMPLY</h2>
                            </div>
                            <div className="hidden md:flex flex-1 justify-end items-center gap-8">
                                <nav className="flex gap-8">
                                    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-text-main dark:text-gray-300 hover:text-primary-dark font-display font-bold text-xl hover:underline decoration-wavy decoration-2 underline-offset-4 decoration-accent transition-all bg-transparent border-none cursor-pointer">Home</button>
                                    <button onClick={() => scrollToSection('features')} className="text-text-main dark:text-gray-300 hover:text-primary-dark font-display font-bold text-xl hover:underline decoration-wavy decoration-2 underline-offset-4 decoration-accent transition-all bg-transparent border-none cursor-pointer">Features</button>
                                    <button onClick={() => scrollToSection('pricing')} className="text-text-main dark:text-gray-300 hover:text-primary-dark font-display font-bold text-xl hover:underline decoration-wavy decoration-2 underline-offset-4 decoration-accent transition-all bg-transparent border-none cursor-pointer">Pricing</button>
                                </nav>
                                <div className="flex gap-4">
                                    <Link to="/login" className="flex items-center justify-center rounded-full h-11 px-6 bg-secondary border-[3px] border-black text-black font-display font-bold transition-all hover:-translate-y-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-none">
                                        Login
                                    </Link>
                                    <Link to="/signup" className="flex items-center justify-center rounded-full h-11 px-6 bg-accent hover:bg-yellow-300 text-black border-[3px] border-black font-display font-bold transition-all hover:-translate-y-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-none">
                                        Sign Up
                                    </Link>
                                </div>
                            </div>
                            <div className="md:hidden flex items-center">
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="text-black bg-white p-2 border-[3px] border-black rounded-lg shadow-cartoon active:shadow-none active:translate-y-1 transition-all z-50 relative"
                                >
                                    {isMenuOpen ? <X className="w-8 h-8 font-black" /> : <Menu className="w-8 h-8 font-black" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="fixed inset-0 z-40 bg-white md:hidden pt-32 px-6 animate-in slide-in-from-top duration-300 flex flex-col items-center">
                        <nav className="flex flex-col gap-8 text-center w-full max-w-sm">
                            <button onClick={() => { setIsMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="font-display font-black text-4xl text-black hover:text-primary transition-colors">Home</button>
                            <button onClick={() => { setIsMenuOpen(false); scrollToSection('features'); }} className="font-display font-black text-4xl text-black hover:text-primary transition-colors">Features</button>
                            <button onClick={() => { setIsMenuOpen(false); scrollToSection('pricing'); }} className="font-display font-black text-4xl text-black hover:text-primary transition-colors">Pricing</button>
                            <hr className="border-[2px] border-gray-100 w-full" />
                            <div className="flex flex-col gap-4 w-full">
                                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="w-full py-4 rounded-2xl border-[3px] border-black font-display font-bold text-xl hover:bg-gray-50 text-black">Log In</Link>
                                <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="w-full py-4 rounded-2xl bg-accent border-[3px] border-black font-display font-bold text-xl shadow-[4px_4px_0px_0px_#000] text-black">
                                    Sign Up
                                </Link>
                            </div>
                        </nav>
                    </div>
                )}

                <section className="relative w-full pt-16 pb-24 lg:pt-32">
                    <div className="absolute top-20 -left-10 w-48 h-48 bg-primary/40 rounded-full blur-3xl animate-float opacity-60"></div>
                    <div className="absolute top-40 right-0 w-64 h-64 bg-hot-pink/30 rounded-full blur-3xl animate-float opacity-60" style={{ animationDelay: '1.5s' }}></div>

                    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="flex flex-col gap-6 text-left z-10 order-2 lg:order-1">

                                <h1 className="text-text-main dark:text-white text-6xl sm:text-7xl lg:text-8xl font-display font-black leading-[0.9] tracking-tight drop-shadow-sm">
                                    Ditch the <span className="text-stroke text-transparent drop-shadow-sm">Paper.</span><br />
                                    <span className="relative inline-block mt-2 text-black z-10">
                                        <span className="relative z-10">Keep Customers.</span>
                                        <svg className="absolute -bottom-2 -left-2 w-[105%] h-[40%] text-primary -z-10" preserveAspectRatio="none" viewBox="0 0 100 100">
                                            <path d="M0 50 Q 50 100 100 50 L 100 90 L 0 90 Z" fill="currentColor"></path>
                                        </svg>
                                    </span>
                                </h1>
                                <p className="text-text-main/90 dark:text-gray-300 text-2xl font-display font-medium leading-relaxed max-w-lg mt-4">
                                    The zero-friction digital loyalty card. No app downloads. Just scan, stamp, and smile! <span className="inline-block animate-bounce">😄</span>
                                </p>
                                <div className="flex flex-col sm:flex-row gap-5 mt-8">
                                    <Link to="/signup" className="group flex items-center justify-center rounded-2xl h-16 px-8 bg-black text-white text-xl font-display font-bold transition-all hover:-translate-y-1 shadow-[6px_6px_0px_0px_#A3E635] hover:shadow-[8px_8px_0px_0px_#A3E635] active:translate-y-0 active:shadow-none border-[3px] border-black">
                                        <span>Get Started Free</span>
                                        <Rocket className="ml-2 w-6 h-6 group-hover:rotate-45 transition-transform" />
                                    </Link>
                                    <button className="flex items-center justify-center rounded-2xl h-16 px-8 bg-white dark:bg-surface-dark border-[3px] border-black dark:border-white text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 text-xl font-display font-bold transition-all hover:-translate-y-1 shadow-[6px_6px_0px_0px_#000] active:translate-y-0 active:shadow-none">
                                        <PlayCircle className="mr-2 w-8 h-8 text-red-500 fill-current" /> Watch Demo
                                    </button>
                                </div>
                                <div className="flex items-center gap-4 mt-10">
                                    <div className="flex -space-x-4">
                                        <div className="w-12 h-12 rounded-full border-[3px] border-black overflow-hidden bg-cover bg-center shadow-sm" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAaP6ytb1r-p_qEpBUdf54ZrynQRZwJ0YL9VAgRweDPF4ChnGf0nW8mAdG_ZpdJZZtyuhEG4MwS9Cn9w6HUuHT9SPkNi2Tm3DlesiiHcDESUoKe3GahYvH4P0QRGqvAyw5PPsN5OWe9aKJ7UQjqIqd125m9jBKAePEaW-i5-a58rp3hpc6cP2cKJAOINpuDl3t44A-FQ_hbmoD8kHQY-dP1gPIxwJaUwXh3W_AYmvUdhHBXezZLx5-0ZK-kmkpZ1BcHivOmS5xV_srw')" }}></div>
                                        <div className="w-12 h-12 rounded-full border-[3px] border-black overflow-hidden bg-cover bg-center shadow-sm" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAibElvGZaOY8okbd6u_DFFlZRuPFYlhnA4ukfiqeV757tdGWxaisasSrt1UDEVOYEuO7zRpyCainVnbv3n_qROv3GbVKcNxcHkyj2kRToXLREJKcNR8BZmJorUad7S0hg4TrQhTAs9SDnDWES8lFDZBUFZilAeb6sVm4kNTZtB2mLasEHKkVBio34jwDfrG08DZViHOdyiq9DfhJ02q950SL-Gsjb1e94wFRsQdiNRXpPc1Rykw-N-tdN1xya1_ofQ2lPn6I_gC6pr')" }}></div>
                                        <div className="w-12 h-12 rounded-full border-[3px] border-black overflow-hidden bg-cover bg-center shadow-sm" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBRxK5rZliPdNXBmCQk3_9tWdJlusEhi7uMlcmG6m_PSJUZUf2sXbd0JtuV0Ci2Grvrcx-XO4fMnrOp3LD7eiTpu4J_RvDphbenVUaB-OZg1Mrt-6kKuY-djE9nk1qw-utJloMLWTSTgM0mfC1Y-Saor9vnxxhkZi1gfoOAMGZeTkPHqEnEmtYRSUDur-O88tDVDkdHB1e9tvqUw7M9KdKX5CXxdWcAq6bsMFLmVjA63WVPhttdnJClkpwQKQ43X7j5useLXUYAwdGm')" }}></div>
                                    </div>
                                    <div>
                                        <div className="flex text-accent drop-shadow-md">
                                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
                                        </div>
                                        <p className="text-sm font-bold font-display">Trusted by 500+ Fun Merchants</p>
                                    </div>
                                </div>
                            </div>

                            <div className="relative h-[600px] flex items-center justify-center order-1 lg:order-2 perspective-1000">
                                <div className="relative w-full max-w-md mx-auto group">
                                    <div className="absolute top-10 -right-10 w-full h-full bg-accent rounded-[3rem] border-[4px] border-black rotate-6 group-hover:rotate-3 transition-transform duration-500"></div>
                                    <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-secondary rounded-full border-[3px] border-black z-20 flex items-center justify-center animate-bounce-slow shadow-cartoon">
                                        <span className="text-4xl">🚀</span>
                                    </div>
                                    <div className="relative rounded-[2.5rem] overflow-hidden border-[4px] border-black bg-white -rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-xl h-[540px]">
                                        <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC6Y7vRBwIPCyibhViiAXz4MDYoWUejW8TzH5uAlfQBVPXvmzzyseO4ckpRvNDNX0Kx0De56ZU4egdU6HxfZecFedEXgpoVIV017GnJwqkU5jZHEC-IYxXKYtI3pGO7xVFodwwu3qVdQcI-3d7ULXZaJcAGWHtb1JhQ9u0JTyfrLd3ABEsaFP3smW5IqGSoZdjpVRQWk5Yt6b1HWsbOpX01ibQ3W9H48bWdrrTh8EXW_VqRmW3Ya7UI19LOdnFpeiLUR4xzGp5gq2Pv')" }}>
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[85%]">
                                                <div className="bg-surface-light/95 backdrop-blur-md rounded-2xl p-5 border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                                                    <div className="flex items-center gap-4 mb-4">
                                                        <div className="size-14 bg-primary rounded-xl border-[3px] border-black flex items-center justify-center text-black shadow-[2px_2px_0px_0px_#000]">
                                                            <Heart className="w-8 h-8 fill-current" />
                                                        </div>
                                                        <div>
                                                            <p className="font-display font-black text-xl text-black">Stamp Added!</p>
                                                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">You rock! 🎸</p>
                                                        </div>
                                                    </div>
                                                    <div className="w-full bg-gray-200 h-6 rounded-full border-[3px] border-black overflow-hidden relative">
                                                        <div className="absolute inset-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')]"></div>
                                                        <div className="h-full w-[60%] bg-primary border-r-[3px] border-black relative"></div>
                                                    </div>
                                                    <div className="flex justify-between mt-2 px-1 font-display font-bold text-sm">
                                                        <span>0</span>
                                                        <span>4/10</span>
                                                        <span>10</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="w-full bg-white border-y-[4px] border-black py-16 relative overflow-hidden -skew-y-2 mb-24 shadow-sm">
                    <div className="absolute inset-0 bg-secondary/10 opacity-40" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                    <div className="max-w-[1200px] mx-auto px-4 text-center transform skew-y-2 relative z-10">
                        <p className="text-base font-black text-gray-400 mb-10 uppercase tracking-[0.2em] bg-white inline-block px-4 py-1 border-2 border-gray-200 rounded-full">Powering loyalty for cool brands</p>
                        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-80">
                            <div className="group flex items-center gap-3 font-display font-black text-3xl text-gray-300 hover:text-black transition-colors duration-300 cursor-default select-none">
                                <Coffee className="w-10 h-10 group-hover:animate-spin" /> BREWCO
                            </div>
                            <div className="group flex items-center gap-3 font-display font-black text-3xl text-gray-300 hover:text-black transition-colors duration-300 cursor-default select-none">
                                <Utensils className="w-10 h-10 group-hover:scale-125 transition-transform" /> BISTRO
                            </div>
                            <div className="group flex items-center gap-3 font-display font-black text-3xl text-gray-300 hover:text-black transition-colors duration-300 cursor-default select-none">
                                <Scissors className="w-10 h-10 group-hover:-rotate-12 transition-transform" /> STYLE
                            </div>
                            <div className="group flex items-center gap-3 font-display font-black text-3xl text-gray-300 hover:text-black transition-colors duration-300 cursor-default select-none">
                                <Dumbbell className="w-10 h-10 group-hover:translate-x-1 transition-transform" /> POWERGYM
                            </div>
                        </div>
                    </div>
                </div>

                <section className="py-20" id="features">
                    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-3xl mx-auto mb-20">
                            <h2 className="inline-block text-black font-black tracking-widest uppercase text-sm mb-4 bg-accent px-4 py-2 rounded-lg border-[3px] border-black shadow-[4px_4px_0px_0px_#000] rotate-2">Why Stamply?</h2>
                            <h3 className="text-5xl md:text-6xl font-display font-black text-text-main dark:text-white mb-6 mt-6 leading-tight">
                                Merchants <br /><span className="text-hot-pink inline-block transform hover:scale-110 transition-transform cursor-pointer">Love Us ❤️</span>
                            </h3>
                            <p className="text-xl text-text-main/70 dark:text-gray-400 font-medium">
                                We make loyalty simple, friction-free, and purely digital so you can focus on your business, not IT.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-10">
                            <div className="group bg-white dark:bg-surface-dark p-8 rounded-[2.5rem] border-[4px] border-black hover:border-black transition-all duration-300 shadow-cartoon hover:shadow-[10px_10px_0px_0px_#000] hover:-translate-y-2 relative overflow-hidden">
                                <div className="absolute -right-10 -top-10 w-32 h-32 bg-secondary rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
                                <div className="relative size-20 bg-white border-[3px] border-black rounded-2xl flex items-center justify-center text-black mb-8 shadow-[5px_5px_0px_0px_#67E8F9] group-hover:rotate-6 transition-transform duration-300">
                                    <Zap className="w-12 h-12" />
                                </div>
                                <h4 className="text-3xl font-display font-black text-text-main dark:text-white mb-4">Zero Friction</h4>
                                <p className="text-text-main/80 dark:text-gray-400 leading-relaxed font-bold text-lg">
                                    No app download required. Your customers just scan a QR code with their camera and go. It's faster than a cheetah! 🐆
                                </p>
                            </div>
                            <div className="group bg-white dark:bg-surface-dark p-8 rounded-[2.5rem] border-[4px] border-black hover:border-black transition-all duration-300 shadow-cartoon hover:shadow-[10px_10px_0px_0px_#000] hover:-translate-y-2 relative overflow-hidden">
                                <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
                                <div className="relative size-20 bg-white border-[3px] border-black rounded-2xl flex items-center justify-center text-black mb-8 shadow-[5px_5px_0px_0px_#A3E635] group-hover:-rotate-6 transition-transform duration-300">
                                    <Timer className="w-12 h-12" />
                                </div>
                                <h4 className="text-3xl font-display font-black text-text-main dark:text-white mb-4">Instant Setup</h4>
                                <p className="text-text-main/80 dark:text-gray-400 leading-relaxed font-bold text-lg">
                                    Create your digital punch card in under 2 minutes. Pick colors, upload logo, print QR. Easy peasy lemon squeezy. 🍋
                                </p>
                            </div>
                            <div className="group bg-white dark:bg-surface-dark p-8 rounded-[2.5rem] border-[4px] border-black hover:border-black transition-all duration-300 shadow-cartoon hover:shadow-[10px_10px_0px_0px_#000] hover:-translate-y-2 relative overflow-hidden">
                                <div className="absolute -right-10 -top-10 w-32 h-32 bg-accent rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
                                <div className="relative size-20 bg-white border-[3px] border-black rounded-2xl flex items-center justify-center text-black mb-8 shadow-[5px_5px_0px_0px_#FACC15] group-hover:scale-110 transition-transform duration-300">
                                    <BarChart3 className="w-12 h-12" />
                                </div>
                                <h4 className="text-3xl font-display font-black text-text-main dark:text-white mb-4">Smart Analytics</h4>
                                <p className="text-text-main/80 dark:text-gray-400 leading-relaxed font-bold text-lg">
                                    Track visits, rewards, and retention from one dashboard. Know who your besties really are. 👯‍♀️
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-24 relative overflow-hidden" id="pricing">
                    <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
                        <svg className="relative block w-[calc(100%+1.3px)] h-[60px] fill-background-light dark:fill-background-dark" data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
                            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
                        </svg>
                    </div>
                    <div className="absolute inset-0 bg-secondary/10 -z-10"></div>
                    <div className="absolute top-1/2 left-10 w-64 h-64 bg-accent rounded-full filter blur-3xl opacity-30"></div>
                    <div className="absolute bottom-10 right-10 w-80 h-80 bg-primary rounded-full filter blur-3xl opacity-30"></div>

                    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative pt-12">
                        <div className="text-center mb-10">
                            <h2 className="text-5xl md:text-6xl font-display font-black text-text-main dark:text-white mb-4">Simple Pricing <span className="inline-block animate-wiggle">🏷️</span></h2>
                            <p className="text-2xl font-display font-bold text-text-main/70 dark:text-gray-400 mb-8">No hidden fees. No spooky contracts. 👻</p>

                            {/* Billing Cycle Toggle */}
                            <div className="inline-flex bg-white dark:bg-surface-dark border-[3px] border-black rounded-full p-1.5 shadow-[4px_4px_0px_0px_#000] relative z-20">
                                <button
                                    onClick={() => setBillingCycle('monthly')}
                                    className={`px-6 py-3 rounded-full font-black text-sm transition-all ${billingCycle === 'monthly' ? 'bg-black text-white' : 'text-text-main hover:bg-gray-100 dark:text-white dark:hover:bg-white/10'}`}
                                >
                                    Monthly
                                </button>
                                <button
                                    onClick={() => setBillingCycle('annual')}
                                    className={`px-6 py-3 rounded-full font-black text-sm transition-all relative ${billingCycle === 'annual' ? 'bg-black text-white' : 'text-text-main hover:bg-gray-100 dark:text-white dark:hover:bg-white/10'}`}
                                >
                                    Annual
                                    {billingCycle !== 'annual' && <span className="absolute -top-3 -right-2 bg-accent text-black text-[10px] px-2 py-0.5 rounded-full border border-black transform rotate-6">Save 17%</span>}
                                </button>
                                <button
                                    onClick={() => setBillingCycle('triannual')}
                                    className={`px-6 py-3 rounded-full font-black text-sm transition-all relative ${billingCycle === 'triannual' ? 'bg-black text-white' : 'text-text-main hover:bg-gray-100 dark:text-white dark:hover:bg-white/10'}`}
                                >
                                    3 Years
                                    {billingCycle !== 'triannual' && <span className="absolute -top-3 -right-2 bg-secondary text-black text-[10px] px-2 py-0.5 rounded-full border border-black transform -rotate-3">Best Value</span>}
                                </button>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
                            {/* Starter Plan */}
                            <div className="relative flex flex-col p-8 bg-white dark:bg-background-dark rounded-[3rem] border-[4px] border-black shadow-cartoon transition-transform hover:-translate-y-2 duration-300">
                                {pricing.starter[billingCycle].badge && (
                                    <div className="absolute -top-4 left-10 bg-secondary border-2 border-black text-black px-4 py-1 rounded-full text-xs font-black uppercase shadow-sm rotate-1">
                                        {pricing.starter[billingCycle].badge}
                                    </div>
                                )}
                                <div className="mb-6 flex items-center justify-between mt-2">
                                    <h3 className="text-3xl font-display font-black text-text-main dark:text-white">Starter</h3>
                                </div>
                                <div className="flex items-baseline gap-1 mb-2">
                                    <span className="text-6xl font-black text-text-main font-display dark:text-white">${pricing.starter[billingCycle].price}</span>
                                    <span className="text-gray-500 font-bold text-xl">{pricing.starter[billingCycle].period}</span>
                                </div>
                                <div className="flex flex-col gap-1 mb-8">
                                    <p className="text-base font-bold text-gray-500">{pricing.starter[billingCycle].billed}</p>
                                    {pricing.starter[billingCycle].savings && (
                                        <p className="text-sm font-black text-green-600 bg-green-100 px-2 py-1 rounded-md w-fit border border-green-200">{pricing.starter[billingCycle].savings}</p>
                                    )}
                                </div>

                                <p className="text-lg font-bold text-text-main/70 dark:text-gray-400 mb-8 min-h-[3.5rem]">Perfect for small shops just getting started.</p>
                                <Link to="/signup" state={{ plan: 'starter', billingCycle }} className="flex items-center justify-center w-full py-4 rounded-2xl bg-white dark:bg-surface-dark border-[3px] border-black text-text-main dark:text-white font-black text-xl mb-8 hover:bg-gray-50 dark:hover:bg-white/5 transition-all shadow-[4px_4px_0px_0px_#e5e7eb] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#e5e7eb] active:translate-y-[4px] active:shadow-none">
                                    Start for Free
                                </Link>
                                <div className="flex flex-col gap-5">
                                    <div className="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
                                        <span className="flex items-center justify-center text-black bg-secondary rounded-lg w-8 h-8 border-2 border-black shadow-[2px_2px_0px_0px_#000]"><Check className="w-5 h-5" /></span>
                                        Single location
                                    </div>
                                    <div className="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
                                        <span className="flex items-center justify-center text-black bg-secondary rounded-lg w-8 h-8 border-2 border-black shadow-[2px_2px_0px_0px_#000]"><Check className="w-5 h-5" /></span>
                                        1–2 stamp cards
                                    </div>
                                    <div className="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
                                        <span className="flex items-center justify-center text-black bg-secondary rounded-lg w-8 h-8 border-2 border-black shadow-[2px_2px_0px_0px_#000]"><Check className="w-5 h-5" /></span>
                                        Unlimited users
                                    </div>
                                    <div className="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
                                        <span className="flex items-center justify-center text-black bg-secondary rounded-lg w-8 h-8 border-2 border-black shadow-[2px_2px_0px_0px_#000]"><Check className="w-5 h-5" /></span>
                                        Staff PIN stamping
                                    </div>
                                    <div className="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
                                        <span className="flex items-center justify-center text-black bg-secondary rounded-lg w-8 h-8 border-2 border-black shadow-[2px_2px_0px_0px_#000]"><Check className="w-5 h-5" /></span>
                                        Basic analytics
                                    </div>
                                </div>
                            </div>

                            {/* Growth Plan */}
                            <div className="relative flex flex-col p-8 bg-white dark:bg-surface-dark rounded-[3rem] border-[5px] border-black shadow-[15px_15px_0px_0px_#A3E635] scale-105 z-10 transform transition-transform hover:scale-[1.07] duration-300">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-accent border-[3px] border-black text-black px-8 py-2 rounded-full text-sm font-black uppercase shadow-[4px_4px_0px_0px_#000] rotate-2 flex items-center gap-2">
                                    <Flame className="w-5 h-5 fill-current" /> Most Popular
                                </div>
                                {pricing.growth[billingCycle].badge && (
                                    <div className="absolute top-6 right-8 text-right">
                                        <span className="bg-primary/20 text-black dark:text-white border border-black/10 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider">
                                            {pricing.growth[billingCycle].badge}
                                        </span>
                                    </div>
                                )}
                                <div className="mb-6 flex items-center justify-between mt-4">
                                    <h3 className="text-3xl font-display font-black text-text-main dark:text-white">Growth</h3>
                                </div>
                                <div className="flex items-baseline gap-1 mb-2">
                                    <span className="text-6xl font-black text-text-main font-display dark:text-white">${pricing.growth[billingCycle].price}</span>
                                    <span className="text-gray-500 font-bold text-xl">{pricing.growth[billingCycle].period}</span>
                                </div>
                                <div className="flex flex-col gap-1 mb-8">
                                    <p className="text-base font-bold text-gray-500">{pricing.growth[billingCycle].billed}</p>
                                    {pricing.growth[billingCycle].savings && (
                                        <p className="text-sm font-black text-green-600 bg-green-100 px-2 py-1 rounded-md w-fit border border-green-200">{pricing.growth[billingCycle].savings}</p>
                                    )}
                                </div>

                                <p className="text-lg font-bold text-text-main/70 dark:text-gray-400 mb-8 min-h-[3.5rem]">For growing businesses that need detailed insights and unlimited reach.</p>
                                <Link to="/signup" state={{ plan: 'growth', billingCycle }} className="flex items-center justify-center w-full py-4 rounded-2xl bg-black text-white font-black text-xl mb-8 hover:bg-gray-800 transition-all shadow-[6px_6px_0px_0px_#A3E635] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_0px_#A3E635] active:translate-y-[4px] active:shadow-none border-2 border-black">
                                    Start Growth Trial
                                </Link>
                                <div className="flex flex-col gap-5">
                                    <div className="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
                                        <span className="flex items-center justify-center text-black bg-primary rounded-lg w-8 h-8 border-2 border-black shadow-[2px_2px_0px_0px_#000]"><Check className="w-5 h-5" /></span>
                                        Everything in Starter
                                    </div>
                                    <div className="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
                                        <span className="flex items-center justify-center text-black bg-primary rounded-lg w-8 h-8 border-2 border-black shadow-[2px_2px_0px_0px_#000]"><Check className="w-5 h-5" /></span>
                                        Multiple stamp cards
                                    </div>
                                    <div className="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
                                        <span className="flex items-center justify-center text-black bg-primary rounded-lg w-8 h-8 border-2 border-black shadow-[2px_2px_0px_0px_#000]"><Check className="w-5 h-5" /></span>

                                    </div>
                                    <div className="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
                                        <span className="flex items-center justify-center text-black bg-primary rounded-lg w-8 h-8 border-2 border-black shadow-[2px_2px_0px_0px_#000]"><Check className="w-5 h-5" /></span>
                                        Birthday Club (email)
                                    </div>
                                    <div className="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
                                        <span className="flex items-center justify-center text-black bg-primary rounded-lg w-8 h-8 border-2 border-black shadow-[2px_2px_0px_0px_#000]"><Check className="w-5 h-5" /></span>
                                        Lapsed customer stats
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-16 text-center">
                            <p className="text-sm font-bold text-gray-400">
                                * Prices per location. Cancel anytime on monthly plans.
                                <br />Annual and 3-Year plans are billed upfront.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="py-24 bg-background-light dark:bg-background-dark relative overflow-hidden">
                    <div className="absolute top-10 left-10 text-8xl opacity-30 rotate-12 animate-wiggle">🥤</div>
                    <div className="absolute bottom-20 right-20 text-8xl opacity-30 -rotate-12 animate-wiggle" style={{ animationDelay: '0.5s' }}>🍔</div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                        <div className="inline-block mb-6">
                            <div className="bg-white p-4 rounded-full border-[4px] border-black shadow-cartoon">
                                <Trash2 className="w-16 h-16 text-black" />
                            </div>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-display font-black text-text-main dark:text-white mb-8 leading-tight">Ready to ditch <br />the paper cards? 🗑️</h2>
                        <p className="text-2xl font-bold text-text-main/80 dark:text-gray-400 mb-12 max-w-2xl mx-auto">Join thousands of happy merchants growing their business with Stamply's zero-friction digital loyalty solution.</p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <Link to="/signup" className="flex items-center justify-center rounded-2xl h-20 px-12 bg-primary hover:bg-primary-dark border-[4px] border-black text-black text-2xl font-black transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-2">
                                Get Started Now!
                            </Link>
                        </div>
                    </div>
                </section>

                <footer className="bg-surface-light dark:bg-surface-dark border-t-[4px] border-black pt-20 pb-10 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border-[3px] border-black px-6 py-3 rounded-full shadow-[4px_4px_0px_0px_#000] rotate-2 hover:rotate-0 transition-transform cursor-pointer">
                        <span className="font-display font-black text-lg flex items-center gap-2">Made with 💚 by Stamply</span>
                    </div>
                    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
                            <div className="col-span-2 md:col-span-1">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="size-10 bg-black rounded-xl flex items-center justify-center -rotate-6 shadow-[3px_3px_0px_0px_#A3E635]">
                                        <Star className="text-white w-6 h-6 fill-current" />
                                    </div>
                                    <span className="text-3xl font-display font-black text-text-main dark:text-white tracking-tight">STAMPLY</span>
                                </div>
                                <p className="text-base font-bold text-text-main/70 dark:text-gray-400 pr-4 leading-relaxed">Making customer loyalty simple, digital, and fun as heck!</p>
                            </div>
                            <div>
                                <h4 className="font-black font-display text-xl text-text-main dark:text-white mb-6 uppercase tracking-wider">Product</h4>
                                <ul className="flex flex-col gap-4 text-base font-bold text-text-main/70 dark:text-gray-400">
                                    <li><button className="hover:text-black hover:translate-x-1 inline-block transition-transform bg-transparent border-none cursor-pointer text-left p-0 font-bold text-inherit" onClick={() => scrollToSection('features')}>Features</button></li>
                                    <li><button className="hover:text-black hover:translate-x-1 inline-block transition-transform bg-transparent border-none cursor-pointer text-left p-0 font-bold text-inherit" onClick={() => scrollToSection('pricing')}>Pricing</button></li>
                                    <li><a className="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Integrations</a></li>
                                    <li><a className="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Changelog</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-black font-display text-xl text-text-main dark:text-white mb-6 uppercase tracking-wider">Company</h4>
                                <ul className="flex flex-col gap-4 text-base font-bold text-text-main/70 dark:text-gray-400">
                                    <li><a className="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">About</a></li>
                                    <li><a className="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Blog</a></li>
                                    <li><a className="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Careers</a></li>
                                    <li><a className="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Contact</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-black font-display text-xl text-text-main dark:text-white mb-6 uppercase tracking-wider">Legal</h4>
                                <ul className="flex flex-col gap-4 text-base font-bold text-text-main/70 dark:text-gray-400">
                                    <li><a className="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Privacy Policy</a></li>
                                    <li><a className="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Terms of Service</a></li>
                                    <li><a className="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Cookie Policy</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t-2 border-gray-200 dark:border-white/10">
                            <p className="text-sm font-bold text-gray-500">© 2023 Stamply Inc. All rights reserved.</p>
                            <div className="flex gap-4 mt-6 md:mt-0">
                                <a className="size-12 flex items-center justify-center rounded-full bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300 shadow-[3px_3px_0px_0px_#000] hover:translate-y-1 hover:shadow-none" href="#">
                                    <ThumbsUp className="w-5 h-5" />
                                </a>
                                <a className="size-12 flex items-center justify-center rounded-full bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300 shadow-[3px_3px_0px_0px_#000] hover:translate-y-1 hover:shadow-none" href="#">
                                    <MessageCircle className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default Landing;
