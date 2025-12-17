import { useState } from 'react';
import { Minus, Plus, Edit2, Save, Gift, CheckCircle, Star } from 'lucide-react';

const RewardConfig = () => {
    const [stamps, setStamps] = useState(9);
    const [rewardName, setRewardName] = useState('1 Free Coffee');
    const [partialRedemption, setPartialRedemption] = useState(false);

    return (
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
            <header className="mb-8">
                <h1 className="text-5xl font-display font-black text-dark mb-2">Configure Rewards</h1>
                <p className="text-xl text-gray-500 font-bold">Set the rules for your digital loyalty program.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
                {/* Form Section */}
                <div className="lg:col-span-7 space-y-8">
                    <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-cartoon border-[3px] border-dark relative overflow-hidden">
                        <form className="space-y-10 relative z-10" onSubmit={(e) => e.preventDefault()}>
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
                                <button className="flex-1 bg-dark text-white font-display font-black text-xl py-5 rounded-2xl border-2 border-dark shadow-cartoon hover:shadow-cartoon-hover hover:-translate-y-1 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-3">
                                    <Save className="w-6 h-6" /> Save Rules
                                </button>
                                <button className="flex-1 bg-white text-dark border-[3px] border-dark font-display font-black text-xl py-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-none hover:translate-y-0.5 transition-all">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Mobile Preview Section */}
                <div className="hidden lg:flex lg:col-span-5 justify-center sticky top-10">
                    <div className="relative w-[340px] rotate-2 transition-transform hover:rotate-1 duration-500">
                        <div className="bg-white p-3 rounded-[3rem] shadow-2xl border-[4px] border-dark relative z-10">
                            <div className="bg-primary h-full rounded-[2.5rem] overflow-hidden relative aspect-[9/19] border-2 border-dark flex flex-col">
                                {/* App Header */}
                                <div className="p-6 flex justify-between items-center bg-primary/80 backdrop-blur-sm z-20">
                                    <div className="w-8 h-1 bg-dark rounded-full"></div>
                                    <span className="font-display font-black text-xl text-dark">My Card</span>
                                    <div className="w-6 h-6 rounded-full border-2 border-dark bg-white"></div>
                                </div>

                                {/* Card Content */}
                                <div className="px-4 flex-1 flex flex-col justify-center">
                                    <div className="bg-dark rounded-[2rem] p-5 text-white shadow-lg relative overflow-hidden mb-6">
                                        <div className="flex justify-between items-start mb-6 relative z-10">
                                            <div>
                                                <h3 className="font-display font-black text-2xl text-secondary">Bean & Brew</h3>
                                                <p className="text-sm font-bold text-white/80 mt-1">Buy {stamps} Get 1 Free</p>
                                            </div>
                                            <div className="bg-secondary text-dark font-black font-display px-3 py-1 rounded-full text-xs border-2 border-dark transform -rotate-3">
                                                ACTIVE
                                            </div>
                                        </div>

                                        {/* Stamps Grid Mockup */}
                                        <div className="grid grid-cols-3 gap-3 mb-4 relative z-10">
                                            {Array.from({ length: Math.min(stamps, 9) }).map((_, i) => (
                                                <div key={i} className={`aspect-square rounded-full flex items-center justify-center border-[3px] ${i < 4 ? 'bg-primary border-dark' : 'bg-white/10 border-dashed border-white/30'}`}>
                                                    {i < 4 ? <Star className="w-5 h-5 text-dark fill-current" /> : <span className="font-display font-bold text-white/30">{i + 1}</span>}
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-center text-xs font-bold text-white/60 uppercase tracking-widest mt-2">{stamps - 4} More to go!</p>
                                    </div>

                                    <button className="w-full bg-primary text-dark py-4 rounded-2xl font-black font-display text-lg border-2 border-dark shadow-[0px_4px_0px_0px_#373B4D] active:shadow-none active:translate-y-1 transition-all">
                                        Scan Code
                                    </button>
                                </div>

                                {/* App Nav */}
                                <div className="bg-white p-4 pb-8 rounded-t-[2rem] border-t-2 border-dark">
                                    <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto"></div>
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
