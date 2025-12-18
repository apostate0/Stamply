import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, UserPlus, Clock, Search, ExternalLink, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { toast } from 'sonner';

const AdminDashboard = () => {
    const [merchants, setMerchants] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [editingMerchant, setEditingMerchant] = useState<any>(null);
    const [newExpiryDate, setNewExpiryDate] = useState('');
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        fetchMerchants();
    }, []);

    const fetchMerchants = async () => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setMerchants(data || []);
        } catch (err) {
            console.error('Error fetching merchants:', err);
            toast.error('Failed to load merchants');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateSubscription = async () => {
        if (!editingMerchant) return;
        setIsUpdating(true);
        try {
            const { error } = await supabase
                .from('profiles')
                .update({ subscription_expires_at: new Date(newExpiryDate).toISOString() })
                .eq('id', editingMerchant.id);

            if (error) throw error;
            toast.success('Subscription updated successfully');
            setEditingMerchant(null);
            fetchMerchants();
        } catch (err: any) {
            console.error(err);
            toast.error(err.message || 'Failed to update subscription');
        } finally {
            setIsUpdating(false);
        }
    };

    const filteredMerchants = merchants.filter((m: any) =>
        m.business_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.slug?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatus = (expiry: string | null) => {
        if (!expiry) return { label: 'No Plan', class: 'bg-gray-100 text-gray-500' };
        const now = new Date();
        const expiryDate = new Date(expiry);
        if (expiryDate < now) return { label: 'Expired', class: 'bg-red-100 text-red-600' };
        return { label: 'Active', class: 'bg-green-100 text-green-600' };
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
            <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <ShieldCheck className="w-8 h-8 text-primary" />
                        <h1 className="text-4xl font-display font-black text-dark tracking-tight">Admin Dashboard</h1>
                    </div>
                    <p className="text-gray-500 font-bold text-lg">System-wide merchant management</p>
                </div>
                <Link
                    to="/admin/merchants/add"
                    className="px-6 py-4 bg-primary text-dark font-display font-black text-lg rounded-2xl border-[3px] border-dark shadow-cartoon hover:translate-y-1 hover:shadow-cartoon-sm transition-all flex items-center justify-center gap-2"
                >
                    <UserPlus className="w-6 h-6" />
                    Add Merchant
                </Link>
            </header>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-3xl border-2 border-dark shadow-cartoon-sm">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center border-2 border-dark/10">
                            <Users className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-400 uppercase">Total Merchants</p>
                            <h3 className="text-3xl font-display font-black text-dark">{merchants.length}</h3>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border-2 border-dark shadow-cartoon-sm">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center border-2 border-dark/10">
                            <Users className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-400 uppercase">Active Subscriptions</p>
                            <h3 className="text-3xl font-display font-black text-dark">
                                {merchants.filter((m: any) => m.subscription_expires_at && new Date(m.subscription_expires_at) > new Date()).length}
                            </h3>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border-2 border-dark shadow-cartoon-sm">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center border-2 border-dark/10">
                            <AlertCircle className="w-6 h-6 text-orange-600" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-400 uppercase">Expired/None</p>
                            <h3 className="text-3xl font-display font-black text-dark">
                                {merchants.filter((m: any) => !m.subscription_expires_at || new Date(m.subscription_expires_at) < new Date()).length}
                            </h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Merchant controls */}
            <div className="bg-white rounded-3xl border-[3px] border-dark shadow-cartoon overflow-hidden">
                <div className="p-6 border-b-2 border-dark flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by name or slug..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-12 pr-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl w-full font-bold text-dark focus:border-primary focus:ring-0 transition-all"
                        />
                    </div>
                    {/* Add Merchant Link will go here probably in the sidebar or a fixed button */}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b-2 border-gray-100">
                                <th className="px-6 py-4 font-display font-black text-dark uppercase text-sm tracking-wider">Merchant</th>
                                <th className="px-6 py-4 font-display font-black text-dark uppercase text-sm tracking-wider">Slug</th>
                                <th className="px-6 py-4 font-display font-black text-dark uppercase text-sm tracking-wider">Status</th>
                                <th className="px-6 py-4 font-display font-black text-dark uppercase text-sm tracking-wider">Expiry</th>
                                <th className="px-6 py-4 font-display font-black text-dark uppercase text-sm tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-gray-100">
                            {filteredMerchants.length > 0 ? filteredMerchants.map((merchant: any) => {
                                const status = getStatus(merchant.subscription_expires_at);
                                return (
                                    <tr key={merchant.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                {merchant.logo_url ? (
                                                    <img src={merchant.logo_url} className="w-10 h-10 rounded-full border-2 border-dark/10 object-cover" />
                                                ) : (
                                                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary-dark border-2 border-dark/10">
                                                        {merchant.business_name.charAt(0)}
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="font-bold text-dark">{merchant.business_name}</p>
                                                    <p className="text-xs font-bold text-gray-400">{merchant.id.slice(0, 8)}...</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-sm font-bold text-gray-500">
                                            {merchant.slug || '—'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border border-dark/5 ${status.class}`}>
                                                {status.label}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-bold text-gray-500">
                                            {merchant.subscription_expires_at ? new Date(merchant.subscription_expires_at).toLocaleDateString() : 'Manual Only'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => {
                                                        setEditingMerchant(merchant);
                                                        setNewExpiryDate(merchant.subscription_expires_at ? new Date(merchant.subscription_expires_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]);
                                                    }}
                                                    className="p-2 hover:bg-white rounded-lg border-2 border-transparent hover:border-dark transition-all text-gray-500 hover:text-dark"
                                                    title="Edit Subscription"
                                                >
                                                    <Clock className="w-5 h-5" />
                                                </button>
                                                {merchant.slug && (
                                                    <a
                                                        href={`/c/${merchant.slug}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="p-2 hover:bg-white rounded-lg border-2 border-transparent hover:border-dark transition-all text-gray-500 hover:text-dark"
                                                    >
                                                        <ExternalLink className="w-5 h-5" />
                                                    </a>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            }) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-400 font-bold">
                                        No merchants found matching your search.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Edit Subscription Modal */}
            {editingMerchant && (
                <div className="fixed inset-0 bg-dark/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[2.5rem] border-[3px] border-dark shadow-cartoon max-w-md w-full p-8 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center border-2 border-dark/10">
                                <Clock className="w-6 h-6 text-primary-dark" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-display font-black text-dark">Edit Subscription</h3>
                                <p className="text-sm font-bold text-gray-400">{editingMerchant.business_name}</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-1">
                                <label className="font-bold text-dark ml-1">New Expiry Date</label>
                                <input
                                    type="date"
                                    value={newExpiryDate}
                                    onChange={(e) => setNewExpiryDate(e.target.value)}
                                    className="block w-full px-4 h-14 rounded-xl border-2 border-gray-100 bg-gray-50 font-bold text-dark focus:border-primary focus:ring-0 transition-all"
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={() => setEditingMerchant(null)}
                                    className="flex-1 py-4 bg-gray-100 text-gray-500 font-display font-black text-lg rounded-2xl border-2 border-transparent hover:border-dark hover:text-dark transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpdateSubscription}
                                    disabled={isUpdating}
                                    className="flex-2 py-4 bg-primary text-dark font-display font-black text-lg rounded-2xl border-[3px] border-dark shadow-cartoon hover:translate-y-1 hover:shadow-cartoon-sm transition-all flex items-center justify-center gap-2 px-8"
                                >
                                    {isUpdating ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Update Expiry'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
