import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Delete, CheckCircle, HelpCircle, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

const StaffAccess = () => {
    const [pin, setPin] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handlePress = (num: string) => {
        if (pin.length < 4) {
            setPin(prev => prev + num);
            setError(null);
        }
    };

    const handleDelete = () => {
        setPin(prev => prev.slice(0, -1));
        setError(null);
    };

    const handleConfirm = async () => {
        if (pin.length !== 4) return;
        setLoading(true);
        setError(null);

        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Please log in first.");

            const { data, error: dbError } = await supabase
                .from('staff_pins')
                .select('*')
                .eq('merchant_id', user.id)
                .eq('pin_code', pin)
                .maybeSingle();

            if (dbError) throw dbError;

            if (data) {
                navigate('/dashboard');
            } else {
                setError("Invalid PIN");
                setPin('');
            }
        } catch (err: any) {
            console.error(err);
            setError(err.message || "Verification failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-primary flex items-center justify-center p-4">
            <div className="w-full max-w-[420px] bg-white rounded-[2.5rem] shadow-cartoon border-[6px] border-white overflow-hidden relative">
                {/* Header */}
                <div className="h-40 bg-gradient-to-b from-secondary/40 to-white flex flex-col justify-center items-center relative">
                    <div className="w-24 h-24 mb-2 flex items-center justify-center relative">
                        <div className="absolute inset-0 bg-dark rounded-full opacity-10 blur-xl"></div>
                        <svg viewBox="0 0 24 24" className="w-20 h-20 text-dark fill-dark drop-shadow-sm transform -rotate-12">
                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#B8C0FF" strokeWidth="2" />
                        </svg>
                    </div>
                    <h1 className="font-display text-3xl font-black text-dark tracking-wide">Staff Access</h1>
                </div>

                <div className="px-8 pb-8 pt-2">
                    <div className="text-center mb-6">
                        <span className={`text-sm font-bold px-4 py-1.5 rounded-full transition-colors ${error ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-500'}`}>
                            {error ? error : "Enter 4-digit PIN to validate"}
                        </span>
                    </div>

                    {/* PIN Dots */}
                    <div className="flex justify-center gap-5 mb-8 bg-gray-50 p-4 rounded-2xl border-2 border-transparent">
                        {[0, 1, 2, 3].map((i) => (
                            <div key={i} className={`w-5 h-5 rounded-full border-4 border-white shadow-sm transition-all duration-200 ${i < pin.length ? 'bg-primary scale-110' : 'bg-gray-200'}`}></div>
                        ))}
                    </div>

                    {/* Keypad */}
                    <div className="grid grid-cols-3 gap-3 mb-8 px-2">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                            <button
                                key={num}
                                onClick={() => handlePress(num.toString())}
                                className="w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white text-3xl font-display font-black text-dark border-b-4 border-gray-200 shadow-sm hover:bg-gray-50 active:border-b-0 active:translate-y-1 transition-all"
                            >
                                {num}
                            </button>
                        ))}
                        <div className="flex items-center justify-center">
                            <button className="text-gray-300 hover:text-secondary transition-colors p-2">
                                <HelpCircle className="w-8 h-8" />
                            </button>
                        </div>
                        <button
                            onClick={() => handlePress('0')}
                            className="w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white text-3xl font-display font-black text-dark border-b-4 border-gray-200 shadow-sm hover:bg-gray-50 active:border-b-0 active:translate-y-1 transition-all"
                        >
                            0
                        </button>
                        <button
                            onClick={handleDelete}
                            className="w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-red-50 text-red-400 border-b-4 border-red-100 active:border-b-0 active:translate-y-1 transition-all"
                        >
                            <Delete className="w-8 h-8" />
                        </button>
                    </div>

                    <div className="flex flex-col gap-3">
                        <button
                            onClick={handleConfirm}
                            disabled={loading || pin.length !== 4}
                            className="w-full py-4 rounded-2xl bg-dark hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-display font-bold text-xl shadow-cartoon border-2 border-dark flex items-center justify-center gap-3 active:translate-y-1 active:shadow-none transition-all"
                        >
                            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>CONFIRM PIN <CheckCircle className="w-6 h-6" /></>}
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="w-full py-3 rounded-xl text-gray-500 font-display font-bold text-lg hover:text-dark transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>

            <div className="fixed bottom-6 text-center w-full pointer-events-none">
                <h2 className="font-display text-5xl text-dark opacity-10 select-none font-black">STAMPLY</h2>
            </div>
        </div>
    );
};

export default StaffAccess;
