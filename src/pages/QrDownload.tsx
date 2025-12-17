import { Link } from 'react-router-dom';
import { Printer, Image as ImageIcon, Code, ArrowLeft, Copy, QrCode as QrIcon } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';
import QRCode from 'react-qr-code';
import { toPng } from 'html-to-image';
import { toast } from 'sonner';

const QrDownload = () => {
    const [slug, setSlug] = useState<string | null>(null);
    const [businessName, setBusinessName] = useState("Your Business");
    const qrRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data } = await supabase.from('profiles').select('slug, business_name').eq('id', user.id).single();
            if (data) {
                setSlug(data.slug);
                setBusinessName(data.business_name);
            }
        };
        fetchProfile();
    }, []);

    const qrUrl = slug ? `${window.location.origin}/#/c/${slug}` : 'Loading...';

    const handleCopyLink = () => {
        navigator.clipboard.writeText(qrUrl);
        toast.success("Link copied to clipboard!");
    };

    const handleDownloadPNG = async () => {
        if (!qrRef.current) return;
        try {
            const dataUrl = await toPng(qrRef.current, { cacheBust: true, backgroundColor: 'white' });
            const link = document.createElement('a');
            link.download = `${slug}-qr.png`;
            link.href = dataUrl;
            link.click();
            toast.success("QR Code downloaded as PNG!");
        } catch (err) {
            console.error(err);
            toast.error("Failed to download PNG");
        }
    };

    const handlePrint = () => {
        window.print();
        toast.success("Sending to printer...");
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-theme(spacing.20))] p-4 bg-background-light dark:bg-background-dark">
            <div className="w-full max-w-md bg-white rounded-[2rem] shadow-cartoon overflow-hidden relative border-[3px] border-dark print:shadow-none print:border-none print:max-w-none print:w-auto">
                {/* Header Graphic */}
                <div className="h-40 bg-secondary/50 relative flex justify-center items-center border-b-[3px] border-dark overflow-hidden print:hidden">
                    {/* Decorative Elements */}
                    <div className="absolute -top-6 -left-6 w-32 h-32 bg-white/40 rounded-full border-2 border-dark/10"></div>
                    <div className="absolute bottom-4 right-8 w-16 h-16 bg-primary rounded-full border-2 border-dark shadow-cartoon-sm animate-bounce"></div>

                    <div className="relative z-10 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                        <div className="w-24 h-24 bg-white rounded-3xl border-[3px] border-dark shadow-cartoon flex items-center justify-center">
                            <QrIcon className="w-12 h-12 text-dark" />
                        </div>
                    </div>
                </div>

                <div className="p-8 pt-6">
                    <div className="text-center mb-8">
                        <h1 className="font-display text-4xl font-black text-dark mb-2">Scan {businessName || 'Me'}!</h1>
                        <p className="text-gray-500 font-bold leading-tight print:hidden">Grab your unique code below so customers can start collecting points.</p>
                        <p className="text-gray-500 font-bold leading-tight hidden print:block">Scan to join our loyalty program instantly!</p>
                    </div>

                    <div className="flex justify-center mb-8">
                        <div className="relative group cursor-pointer" ref={qrRef}>
                            <div className="absolute inset-0 bg-secondary rounded-2xl transform rotate-3 scale-105 border-[3px] border-dark print:hidden"></div>
                            <div className="bg-white p-5 rounded-2xl border-[3px] border-dark relative transform -rotate-2 group-hover:rotate-0 transition-transform duration-300 print:rotate-0 print:border-4 print:shadow-none">
                                <div className="bg-white rounded-lg p-2 border-2 border-dashed border-gray-300 print:border-none">
                                    {/* Real QR */}
                                    <div className="bg-white p-2">
                                        {slug ? (
                                            <QRCode
                                                value={qrUrl}
                                                size={160}
                                                viewBox={`0 0 160 160`}
                                                fgColor="#000000"
                                                bgColor="#FFFFFF"
                                                level="Q"
                                            />
                                        ) : (
                                            <div className="w-40 h-40 bg-gray-100 animate-pulse rounded-md" />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8 print:hidden">
                        <button
                            onClick={handleDownloadPNG}
                            className="relative overflow-hidden bg-white p-4 rounded-2xl border-[3px] border-dark shadow-cartoon hover:bg-gray-50 active:translate-y-1 active:shadow-none transition-all group"
                        >
                            <div className="absolute top-0 right-0 w-8 h-8 bg-primary rounded-bl-2xl z-0 transition-transform group-hover:scale-[10] origin-top-right duration-500"></div>
                            <div className="relative z-10 flex flex-col items-center">
                                <ImageIcon className="w-8 h-8 mb-1 text-dark" />
                                <span className="font-display font-black text-lg text-dark">PNG</span>
                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider bg-gray-100 px-2 py-0.5 rounded-full mt-1">Image</span>
                            </div>
                        </button>
                        {/* 
                            For "SVG", react-qr-code renders an SVG. We can just suggest Printing for PDF/Vector quality
                            or implement complex SVG export. For now, let's keep it simple or remove SVG in favor of PDF.
                            Let's map this button to Print as "PDF / Vector"
                        */}
                        <button
                            onClick={handlePrint}
                            className="relative overflow-hidden bg-white p-4 rounded-2xl border-[3px] border-dark shadow-cartoon hover:bg-gray-50 active:translate-y-1 active:shadow-none transition-all group"
                        >
                            <div className="absolute top-0 right-0 w-8 h-8 bg-secondary rounded-bl-2xl z-0 transition-transform group-hover:scale-[10] origin-top-right duration-500"></div>
                            <div className="relative z-10 flex flex-col items-center">
                                <Printer className="w-8 h-8 mb-1 text-dark" />
                                <span className="font-display font-black text-lg text-dark">Print</span>
                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider bg-gray-100 px-2 py-0.5 rounded-full mt-1">PDF / Poster</span>
                            </div>
                        </button>
                    </div>

                    <div className="mb-8 print:hidden">
                        <label className="block text-sm font-display font-bold text-dark mb-2 ml-1">Direct Link</label>
                        <div className="relative group">
                            <div className="absolute inset-0 bg-dark rounded-xl translate-y-1 translate-x-1"></div>
                            <div className="relative bg-white border-[3px] border-dark rounded-xl flex items-center overflow-hidden">
                                <div className="pl-3 pr-2 text-gray-400"><Code className="w-5 h-5" /></div>
                                <input type="text" readOnly value={qrUrl} className="w-full py-3 px-0 border-none bg-transparent font-bold text-dark text-sm focus:ring-0" />
                                <button
                                    onClick={handleCopyLink}
                                    className="p-2 mr-1 hover:bg-gray-100 rounded-lg text-dark transition-colors"
                                >
                                    <Copy className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 print:hidden">
                        <Link to="/dashboard" className="w-full py-3 text-gray-500 font-bold font-display hover:text-dark transition-colors flex items-center justify-center gap-1">
                            <ArrowLeft className="w-5 h-5" /> Back to Dashboard
                        </Link>
                    </div>
                </div>
            </div>

            {/* Simple print stylesheet adjustment */}
            <style>{`
                @media print {
                    @page { margin: 0; size: auto; }
                    body { background: white; }
                    /* Hide everything except the QR card container */
                    body > * { display: none; }
                    #root { display: block; }
                    /* Target the main container */
                    .min-h-\\[calc\\(100vh-theme\\(spacing\\.20\\)\\)\\] { display: block; min-height: 0; padding: 0; }
                    .shadow-cartoon { box-shadow: none !important; }
                    
                    /* Center content on page */
                    .w-full.max-w-md { 
                        width: 100%; 
                        max-width: none; 
                        border: none; 
                        position: absolute; 
                        top: 50%; 
                        left: 50%; 
                        transform: translate(-50%, -50%);
                        text-align: center;
                    }
                    
                    /* Make QR bigger on print */
                    svg { width: 300px !important; height: 300px !important; }
                }
            `}</style>
        </div>
    );
};

export default QrDownload;
