import { useState, useEffect, type ChangeEvent } from 'react';
import { supabase } from '../lib/supabase';
import { Camera, Star, Coffee, Save, Loader2, Palette, Type, X } from 'lucide-react';
import { toast } from 'sonner';

const Customization = () => {
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
    const [businessName, setBusinessName] = useState("");
    const [customText, setCustomText] = useState("");
    const [backgroundColor, setBackgroundColor] = useState("#ffffff");
    const [logoUrl, setLogoUrl] = useState<string | null>(null);
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [backgroundImageUrl, setBackgroundImageUrl] = useState<string | null>(null);
    const [backgroundImageFile, setBackgroundImageFile] = useState<File | null>(null);
    const [backgroundImagePreview, setBackgroundImagePreview] = useState<string | null>(null);
    const [merchantId, setMerchantId] = useState<string | null>(null);
    const [rewardRule, setRewardRule] = useState(9); // Default for preview

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) return;
                setMerchantId(user.id);

                const { data: profile } = await supabase
                    .from('profiles')
                    .select('business_name, logo_url, custom_text, card_background_color, card_background_image_url')
                    .eq('id', user.id)
                    .single();

                if (profile) {
                    setBusinessName(profile.business_name || "");
                    setCustomText(profile.custom_text || "Loyalty Card");
                    setBackgroundColor(profile.card_background_color || "#ffffff");
                    setLogoUrl(profile.logo_url);
                    setLogoPreview(profile.logo_url);
                    setBackgroundImageUrl(profile.card_background_image_url);
                    setBackgroundImagePreview(profile.card_background_image_url);
                }

                // Fetch latest reward rule for preview
                const { data: rules } = await supabase
                    .from('reward_rules')
                    .select('stamps_required')
                    .eq('merchant_id', user.id)
                    .order('created_at', { ascending: false });

                if (rules && rules.length > 0) setRewardRule(rules[0].stamps_required);

            } catch (error) {
                console.error("Error fetching profile:", error);
                toast.error("Failed to load settings");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setLogoFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleBackgroundImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setBackgroundImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setBackgroundImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const deleteOldFile = async (oldUrl: string, bucket: 'logos' | 'card-backgrounds') => {
        try {
            const separator = `/${bucket}/`;
            const pathSegments = oldUrl.split(separator);
            if (pathSegments.length > 1) {
                const path = pathSegments[1];
                const { error } = await supabase.storage.from(bucket).remove([path]);
                if (error) console.error(`Error deleting old file from ${bucket}:`, error);
            }
        } catch (err) {
            console.error(`Failed to delete old file from ${bucket}:`, err);
        }
    };

    const handleSave = async () => {
        if (!merchantId) return;
        setIsSaving(true);

        try {
            let finalLogoUrl = logoUrl;
            let finalBackgroundImageUrl = backgroundImageUrl;

            // 1. If new logo file, upload and delete old
            if (logoFile) {
                const fileExt = logoFile.name.split('.').pop();
                const fileName = `${merchantId}/logo_${Math.random()}.${fileExt}`;
                const { error: uploadError } = await supabase.storage
                    .from('logos')
                    .upload(fileName, logoFile);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from('logos')
                    .getPublicUrl(fileName);

                if (logoUrl) await deleteOldFile(logoUrl, 'logos');

                finalLogoUrl = publicUrl;
                setLogoUrl(publicUrl);
                setLogoFile(null);
            }

            // 2. If new background image file, upload and delete old
            if (backgroundImageFile) {
                const fileExt = backgroundImageFile.name.split('.').pop();
                const fileName = `${merchantId}/bg_${Math.random()}.${fileExt}`;
                const { error: uploadError } = await supabase.storage
                    .from('card-backgrounds')
                    .upload(fileName, backgroundImageFile);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from('card-backgrounds')
                    .getPublicUrl(fileName);

                if (backgroundImageUrl) await deleteOldFile(backgroundImageUrl, 'card-backgrounds');

                finalBackgroundImageUrl = publicUrl;
                setBackgroundImageUrl(publicUrl);
                setBackgroundImageFile(null);
            }

            // 3. Update Profile
            const { error: updateError } = await supabase
                .from('profiles')
                .update({
                    business_name: businessName,
                    custom_text: customText,
                    card_background_color: backgroundColor,
                    logo_url: finalLogoUrl,
                    card_background_image_url: finalBackgroundImageUrl
                })
                .eq('id', merchantId);

            if (updateError) throw updateError;

            toast.success("Settings saved successfully!");
        } catch (error: any) {
            console.error("Error saving customization:", error);
            toast.error(error.message || "Failed to save settings");
        } finally {
            setIsSaving(false);
        }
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
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-display font-black text-dark flex items-center gap-3">
                    <Palette className="w-8 h-8 md:w-10 md:h-10 text-primary" /> Customization
                </h1>
                <p className="text-gray-500 font-bold mt-2 text-sm md:text-base">Personalize how your customers see your stamp card.</p>
            </div>

            {/* Mobile Tab Switcher */}
            <div className="flex md:hidden bg-white p-2 rounded-2xl border-[3px] border-dark shadow-cartoon-sm mb-8">
                <button
                    onClick={() => setActiveTab('editor')}
                    className={`flex-1 py-3 font-display font-black text-sm rounded-xl transition-all ${activeTab === 'editor' ? 'bg-primary text-dark border-2 border-dark shadow-cartoon-ssm' : 'text-gray-400'
                        }`}
                >
                    Editor
                </button>
                <button
                    onClick={() => setActiveTab('preview')}
                    className={`flex-1 py-3 font-display font-black text-sm rounded-xl transition-all ${activeTab === 'preview' ? 'bg-secondary text-dark border-2 border-dark shadow-cartoon-ssm' : 'text-gray-400'
                        }`}
                >
                    Live Preview
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* Left: Settings */}
                <div className={`space-y-8 ${activeTab === 'editor' ? 'block' : 'hidden md:block'}`}>
                    <div className="bg-white rounded-[2.5rem] border-[3px] border-dark shadow-cartoon p-6 md:p-8 space-y-6">
                        {/* Business Name */}
                        <div className="space-y-2">
                            <label className="font-bold text-dark flex items-center gap-2">
                                <Type className="w-4 h-4" /> Business Name
                            </label>
                            <input
                                type="text"
                                value={businessName}
                                onChange={(e) => setBusinessName(e.target.value)}
                                className="block w-full px-4 h-14 rounded-xl border-2 border-gray-200 bg-white font-bold text-dark focus:border-dark focus:ring-0 shadow-sm transition-all"
                            />
                        </div>

                        {/* Custom Text */}
                        <div className="space-y-2">
                            <label className="font-bold text-dark flex items-center gap-2">
                                <Type className="w-4 h-4" /> Custom Subtitle
                            </label>
                            <input
                                type="text"
                                value={customText}
                                onChange={(e) => setCustomText(e.target.value)}
                                className="block w-full px-4 h-14 rounded-xl border-2 border-gray-200 bg-white font-bold text-dark focus:border-dark focus:ring-0 shadow-sm transition-all"
                                placeholder="Loyalty Card"
                            />
                        </div>

                        {/* Logo Upload */}
                        <div className="space-y-2">
                            <label className="font-bold text-dark flex items-center gap-2">
                                <Camera className="w-4 h-4" /> Store Logo
                            </label>
                            <div className="flex items-center gap-6">
                                <div className="relative group shrink-0">
                                    {logoPreview ? (
                                        <img src={logoPreview} className="w-24 h-24 rounded-full border-4 border-dark object-cover shadow-cartoon-sm" alt="Logo" />
                                    ) : (
                                        <div className="w-24 h-24 rounded-full border-4 border-dark bg-primary flex items-center justify-center shadow-cartoon-sm">
                                            <span className="font-display font-black text-3xl text-dark">{businessName ? businessName.charAt(0) : '?'}</span>
                                        </div>
                                    )}
                                    <label className="absolute -bottom-2 -right-2 p-2 bg-white border-2 border-dark rounded-full shadow-cartoon-sm cursor-pointer hover:bg-gray-50 transition-colors">
                                        <Camera className="w-4 h-4 text-dark" />
                                        <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                                    </label>
                                </div>
                                <div className="text-sm">
                                    <p className="font-bold text-dark">Change your logo</p>
                                    <p className="text-gray-500">Square image, high quality.</p>
                                </div>
                            </div>
                        </div>

                        {/* Card Background Image Upload */}
                        <div className="space-y-2">
                            <label className="font-bold text-dark flex items-center gap-2">
                                <Camera className="w-4 h-4" /> Card Background Image (Optional)
                            </label>
                            <div className="flex items-center gap-6">
                                <div className="relative group shrink-0">
                                    {backgroundImagePreview ? (
                                        <div className="relative group overflow-hidden rounded-xl border-4 border-dark shadow-cartoon-sm">
                                            <img src={backgroundImagePreview} className="w-40 h-24 object-cover" alt="Background" />
                                            <button
                                                onClick={() => {
                                                    setBackgroundImagePreview(null);
                                                    setBackgroundImageFile(null);
                                                    setBackgroundImageUrl(null);
                                                }}
                                                className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full border border-dark opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </div>
                                    ) : (
                                        <label className="flex flex-col items-center justify-center w-40 h-24 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-white hover:bg-gray-50 hover:border-dark transition-all">
                                            <Camera className="w-6 h-6 text-gray-400 mb-1" />
                                            <p className="text-[10px] text-gray-500 font-bold">Upload BG</p>
                                            <input type="file" className="hidden" accept="image/*" onChange={handleBackgroundImageUpload} />
                                        </label>
                                    )}
                                    {backgroundImagePreview && (
                                        <label className="absolute -bottom-2 -right-2 p-2 bg-white border-2 border-dark rounded-full shadow-cartoon-sm cursor-pointer hover:bg-gray-50 transition-colors">
                                            <Camera className="w-4 h-4 text-dark" />
                                            <input type="file" className="hidden" accept="image/*" onChange={handleBackgroundImageUpload} />
                                        </label>
                                    )}
                                </div>
                                <div className="text-sm">
                                    <p className="font-bold text-dark">Background Image</p>
                                    <p className="text-gray-500">Overwrites background color.</p>
                                </div>
                            </div>
                        </div>

                        {/* Background Color */}
                        <div className="space-y-2">
                            <label className="font-bold text-dark flex items-center gap-2">
                                <Palette className="w-4 h-4" /> Card Background Color
                            </label>
                            <div className="flex items-center gap-4">
                                <input
                                    type="color"
                                    value={backgroundColor}
                                    onChange={(e) => setBackgroundColor(e.target.value)}
                                    className="h-14 w-28 rounded-xl border-2 border-gray-200 bg-white cursor-pointer p-1"
                                />
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        value={backgroundColor}
                                        onChange={(e) => setBackgroundColor(e.target.value)}
                                        className="w-full px-4 h-14 rounded-xl border-2 border-gray-200 bg-white font-bold text-dark uppercase"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Save Button */}
                        <div className="pt-4">
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="w-full py-4 bg-dark text-white font-display font-black text-xl rounded-2xl shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-0.5 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {isSaving ? <Loader2 className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6" />}
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right: Mobile Preview */}
                <div className={`flex flex-col items-center ${activeTab === 'preview' ? 'block' : 'hidden lg:flex'} lg:col-span-1 sticky top-10`}>
                    <p className="font-display font-black text-dark mb-6 text-xl bg-primary/20 px-4 py-2 rounded-full border-2 border-dark/10 shadow-sm">
                        Mobile Preview
                    </p>

                    <div className="relative w-[340px] rotate-2 transition-transform hover:rotate-1 duration-500">
                        <div className="bg-white p-3 rounded-[3rem] shadow-2xl border-[4px] border-dark relative z-10">
                            <div className="bg-gray-50 h-full rounded-[2.5rem] overflow-hidden relative aspect-[9/19] border-2 border-dark flex flex-col">
                                {/* App Header Mockup */}
                                <div className="p-4 flex justify-between items-center bg-white border-b-2 border-gray-100">
                                    <div className="w-10 h-2 bg-gray-100 rounded-full"></div>
                                    <div className="w-6 h-6 rounded-full bg-gray-100"></div>
                                </div>

                                {/* Phone Content */}
                                <div className="p-4 flex-1 flex flex-col items-center justify-center">
                                    <div className="w-full text-center mb-4">
                                        {logoPreview ? (
                                            <img src={logoPreview} className="w-16 h-16 rounded-full border-2 border-dark object-cover shadow-cartoon-sm mx-auto mb-2" alt="Logo" />
                                        ) : (
                                            <div className="w-16 h-16 rounded-full border-2 border-dark bg-primary flex items-center justify-center shadow-cartoon-sm mx-auto mb-2">
                                                <span className="font-display font-black text-xl text-dark">{businessName ? businessName.charAt(0) : '?'}</span>
                                            </div>
                                        )}
                                        <h3 className="font-display font-black text-xl text-dark leading-tight">{businessName || "Your Business"}</h3>
                                        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">{customText || "Loyalty Card"}</p>
                                    </div>

                                    {/* Card Preview (Matches Card.tsx) */}
                                    <div
                                        className="w-full bg-white rounded-[1.5rem] p-4 shadow-cartoon border-[2px] border-dark relative overflow-hidden mb-4"
                                        style={{
                                            backgroundColor: backgroundColor,
                                            backgroundImage: backgroundImagePreview ? `url(${backgroundImagePreview})` : 'none',
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }}
                                    >
                                        <div className="flex justify-between items-center mb-4">
                                            <div className="bg-secondary/20 text-secondary-dark px-2 py-0.5 rounded-full text-[8px] font-black border border-secondary uppercase tracking-tight">
                                                Member
                                            </div>
                                            <p className="text-[10px] font-black font-display text-dark">4 / {rewardRule}</p>
                                        </div>

                                        <div className="grid grid-cols-4 gap-2 mb-4">
                                            {Array.from({ length: rewardRule }).map((_, i) => (
                                                <div
                                                    key={i}
                                                    className={`aspect-square rounded-full flex items-center justify-center border-2 transition-all ${i < 4
                                                        ? 'bg-secondary border-dark shadow-[1px_1px_0px_0px_#000]'
                                                        : 'bg-white/80 border-gray-200'
                                                        }`}
                                                >
                                                    {i < 4 && <Star className="w-3 h-3 text-dark fill-white" />}
                                                </div>
                                            ))}
                                        </div>

                                        <div className="text-center">
                                            <p className="text-[8px] font-bold text-gray-400 mb-0.5 uppercase">Current Reward Goal</p>
                                            <p className="text-[10px] font-black text-dark flex items-center justify-center gap-1">
                                                <Coffee className="w-3 h-3" />
                                                Free Reward
                                            </p>
                                        </div>
                                    </div>

                                    <button className="w-full bg-primary text-dark py-3 rounded-xl font-black font-display text-sm border-2 border-dark shadow-[0px_3px_0px_0px_#373B4D] uppercase">
                                        Scan Code
                                    </button>
                                </div>

                                {/* App Nav Mockup */}
                                <div className="bg-white p-3 border-t-2 border-dark flex justify-around">
                                    <div className="w-4 h-4 bg-gray-100 rounded-lg"></div>
                                    <div className="w-4 h-4 bg-primary rounded-lg border-2 border-dark"></div>
                                    <div className="w-4 h-4 bg-gray-100 rounded-lg"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Customization;
