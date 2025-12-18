import { Lock, Eye, Save } from 'lucide-react';

const StaffPinManage = () => {
    return (
        <div className="min-h-[calc(100vh-theme(spacing.20))] flex flex-col items-center justify-center p-2 sm:p-4">
            <div className="w-full max-w-sm bg-white rounded-[2rem] shadow-cartoon border-[3px] border-dark overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-secondary border-b-[3px] border-dark"></div>

                <div className="p-6 pt-8 border-b-[3px] border-dashed border-dark/20 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-full border-[3px] border-dark mb-2 shadow-cartoon-sm">
                        <Lock className="text-dark w-6 h-6" />
                    </div>
                    <h1 className="text-2xl font-display font-bold text-dark mb-1">Staff PIN</h1>
                    <p className="text-gray-500 font-bold text-sm leading-relaxed">
                        Set a 4-digit code for your team.
                    </p>
                </div>

                <div className="p-6 flex flex-col gap-4 bg-white">
                    {['Current PIN', 'New PIN'].map((label, idx) => (
                        <div key={idx} className="flex flex-col gap-1">
                            <label className="text-dark text-base font-display font-bold ml-1">{label}</label>
                            <div className="relative flex w-full items-stretch group">
                                <input
                                    type="password"
                                    maxLength={4}
                                    placeholder="••••"
                                    className="flex w-full flex-1 rounded-xl border-[3px] border-dark/20 bg-gray-50 text-dark placeholder:text-gray-300 h-12 px-4 pr-12 text-xl tracking-[0.5em] font-display font-bold focus:border-dark focus:bg-white focus:shadow-cartoon-sm transition-all focus:ring-0"
                                />
                                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark">
                                    <Eye className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="mt-1 flex items-start gap-2 bg-secondary/20 p-2 rounded-lg border-2 border-secondary border-dashed">
                        <div className="bg-secondary rounded-full w-4 h-4 flex items-center justify-center border border-dark flex-shrink-0 mt-0.5">
                            <span className="text-[10px] font-bold text-dark">i</span>
                        </div>
                        <p className="text-xs font-bold text-dark/70">Make sure it's exactly 4 characters!</p>
                    </div>

                    <div className="pt-2 flex flex-col gap-2">
                        <button className="w-full h-12 bg-primary hover:bg-primary-dark text-dark font-display font-bold text-lg rounded-xl border-[3px] border-dark shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-2 relative overflow-hidden group">
                            <Save className="w-5 h-5" />
                            <span>Save PIN</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StaffPinManage;
