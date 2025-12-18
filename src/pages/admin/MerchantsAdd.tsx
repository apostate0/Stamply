import { useState } from 'react';
import { UserPlus, Calendar, Mail, Building2, Link as LinkIcon, Loader2, Save, ArrowLeft } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const AdminAddMerchant = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [businessName, setBusinessName] = useState('');
    const [slug, setSlug] = useState('');
    const [password, setPassword] = useState('');
    const [durationMonths, setDurationMonths] = useState(1);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Note: In a real system, this would call an Edge Function to create the Auth user.
            // For this implementation, we'll store it in a 'pre_authorized_merchants' table.

            const expiresAt = new Date();
            expiresAt.setMonth(expiresAt.getMonth() + durationMonths);

            // We'll use a custom table to track these offline payments
            const { error } = await supabase
                .from('admin_invitations')
                .insert({
                    email: email.toLowerCase(),
                    business_name: businessName,
                    slug: slug.toLowerCase() || businessName.toLowerCase().replace(/\s+/g, '-'),
                    subscription_expires_at: expiresAt.toISOString(),
                    status: 'pending',
                    temp_password: password // Store temporarily for the admin to use or for an edge function
                });

            if (error) throw error;

            toast.success('Merchant invitation created!');
            navigate('/admin/dashboard');
        } catch (err: any) {
            console.error(err);
            toast.error(err.message || 'Failed to create merchant invitation');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-2xl mx-auto">
            <button
                onClick={() => navigate('/admin/dashboard')}
                className="flex items-center gap-2 text-gray-500 font-bold hover:text-dark mb-6 transition-colors"
            >
                <ArrowLeft className="w-5 h-5" /> Back to Dashboard
            </button>

            <header className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <UserPlus className="w-8 h-8 text-primary" />
                    <h1 className="text-4xl font-display font-black text-dark tracking-tight">Add Merchant</h1>
                </div>
                <p className="text-gray-500 font-bold text-lg">Manually register a merchant who paid offline</p>
            </header>

            <form onSubmit={handleCreate} className="space-y-6">
                <div className="bg-white p-8 rounded-[2.5rem] border-[3px] border-dark shadow-cartoon space-y-6">
                    <div className="space-y-1">
                        <label className="font-bold text-dark ml-1">Business Name</label>
                        <div className="relative">
                            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                required
                                value={businessName}
                                onChange={(e) => setBusinessName(e.target.value)}
                                placeholder="e.g. Sunny Coffee"
                                className="block w-full pl-12 pr-4 h-14 rounded-xl border-2 border-gray-100 bg-gray-50 font-bold text-dark focus:border-primary focus:ring-0 transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="font-bold text-dark ml-1">Merchant Email</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="merchant@email.com"
                                className="block w-full pl-12 pr-4 h-14 rounded-xl border-2 border-gray-100 bg-gray-50 font-bold text-dark focus:border-primary focus:ring-0 transition-all"
                            />
                        </div>
                        <p className="text-[10px] font-bold text-gray-400 ml-1">When they sign up with this email, their plan will be auto-applied.</p>
                    </div>

                    <div className="space-y-1">
                        <label className="font-bold text-dark ml-1">Custom Slug (Optional)</label>
                        <div className="relative">
                            <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                value={slug}
                                onChange={(e) => setSlug(e.target.value)}
                                placeholder="sunny-coffee"
                                className="block w-full pl-12 pr-4 h-14 rounded-xl border-2 border-gray-100 bg-gray-50 font-bold text-dark focus:border-primary focus:ring-0 transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="font-bold text-dark ml-1">Account Password</label>
                        <div className="relative">
                            <Save className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Temporary password"
                                className="block w-full pl-12 pr-4 h-14 rounded-xl border-2 border-gray-100 bg-gray-50 font-bold text-dark focus:border-primary focus:ring-0 transition-all"
                            />
                        </div>
                        <p className="text-[10px] font-bold text-gray-400 ml-1">Creating the account directly requires an Edge Function. For now, this is stored in the invitation record.</p>
                    </div>

                    <div className="space-y-1">
                        <label className="font-bold text-dark ml-1">Subscription Duration</label>
                        <div className="grid grid-cols-3 gap-3">
                            {[1, 6, 12].map((m) => (
                                <button
                                    key={m}
                                    type="button"
                                    onClick={() => setDurationMonths(m)}
                                    className={`py-3 rounded-xl border-2 font-bold transition-all ${durationMonths === m ? 'bg-secondary/20 border-secondary text-dark' : 'bg-gray-50 border-gray-100 text-gray-400 hover:border-dark'}`}
                                >
                                    {m} {m === 1 ? 'Month' : 'Months'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-blue-500 mt-0.5" />
                        <div>
                            <p className="text-xs font-bold text-blue-700">Subscription Expiry</p>
                            <p className="text-sm font-black text-blue-900">
                                {new Date(new Date().setMonth(new Date().getMonth() + durationMonths)).toLocaleDateString(undefined, {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </p>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-dark text-white font-display font-black text-xl rounded-2xl shadow-cartoon hover:translate-y-1 hover:shadow-cartoon-sm transition-all flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                            <>
                                <Save className="w-6 h-6" />
                                Create Merchant Record
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AdminAddMerchant;
