import { Link } from 'react-router-dom';
import { Printer, Image as ImageIcon, Code, ArrowLeft, Copy, QrCode as QrIcon } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { toast, Toaster } from 'sonner';
import { QRCodeSVG } from 'qrcode.react';
import * as QRCodeGenerator from 'qrcode';
import { supabase } from '../lib/supabase';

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

    const qrUrl = slug ? `${window.location.origin}/c/${slug}` : 'Loading...';

    const handleCopyLink = () => {
        navigator.clipboard.writeText(qrUrl);
        toast.success("Link copied to clipboard!");
    };

    const handleDownloadPNG = async (): Promise<void> => {
        if (!slug) return;
        try {
            const qrValue = `${window.location.origin}/c/${slug}`;
            const qrSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            qrSvg.setAttribute('width', '1024');
            qrSvg.setAttribute('height', '1024');
            qrSvg.setAttribute('viewBox', '0 0 1024 1024');
            
            const qrCode = await QRCodeGenerator.toDataURL(qrValue, {
                errorCorrectionLevel: 'Q',
                margin: 0,
                width: 1024
            });
            
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();
            
            img.onload = () => {
                canvas.width = img.width;
                canvas.height = img.height;
                ctx?.drawImage(img, 0, 0);
                
                const pngUrl = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.download = `${slug}-qr.png`;
                link.href = pngUrl;
                link.click();
                
                toast.success("QR Code downloaded!");
            };
            
            img.src = qrCode;
        } catch (err) {
            console.error(err);
            toast.error("Failed to download QR code");
        }
    };

    const handlePrint = (): void => {
        const printWindow = window.open('', '_blank');
        if (!printWindow) return;
        
        const qrUrl = `${window.location.origin}/c/${slug}`;
        
        const printContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>${businessName || 'Your Business'} - QR Code</title>
                <style>
                    @page { margin: 0; size: auto; }
                    body { 
                        margin: 0;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                    }
                    .qr-container {
                        text-align: center;
                        padding: 20px;
                    }
                    .business-name {
                        font-family: Arial, sans-serif;
                        font-size: 24px;
                        font-weight: bold;
                        margin-bottom: 10px;
                    }
                    .scan-text {
                        font-family: Arial, sans-serif;
                        color: #666;
                        margin-top: 10px;
                    }
                </style>
            </head>
            <body>
                <div class="qr-container">
                    <div class="business-name">${businessName || 'Your Business'}</div>
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(qrUrl)}" alt="QR Code" />
                    <div class="scan-text">Scan to join our loyalty program</div>
                </div>
                <script>
                    window.onload = function() {
                        window.print();
                        window.onafterprint = function() {
                            window.close();
                        };
                    };
                </script>
            </body>
            </html>
        `;
        
        printWindow.document.open();
        printWindow.document.write(printContent);
        printWindow.document.close();
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-theme(spacing.20))] p-4 md:p-8 bg-background-light dark:bg-background-dark">
            <div className="w-full max-w-5xl bg-white rounded-[2rem] shadow-cartoon overflow-hidden relative border-[3px] border-dark print:shadow-none print:border-none print:max-w-none print:w-auto">
                {/* Header Graphic - Only show on mobile */}
                <div className="md:hidden h-32 bg-secondary/50 relative flex justify-center items-center border-b-[3px] border-dark overflow-hidden print:hidden">
                    <div className="absolute -top-6 -left-6 w-24 h-24 bg-white/40 rounded-full border-2 border-dark/10"></div>
                    <div className="absolute bottom-4 right-8 w-12 h-12 bg-primary rounded-full border-2 border-dark shadow-cartoon-sm animate-bounce"></div>
                    <div className="relative z-10 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                        <div className="w-16 h-16 bg-white rounded-2xl border-[3px] border-dark shadow-cartoon flex items-center justify-center">
                            <QrIcon className="w-8 h-8 text-dark" />
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row p-6 md:p-8 gap-8">
                    {/* Left Column - Actions */}
                    <div className="md:w-1/2 space-y-6">
                        <div className="text-center md:text-left">
                            <h1 className="font-display text-3xl md:text-4xl font-black text-dark mb-2">Scan {businessName || 'Me'}!</h1>
                            <p className="text-gray-500 font-bold leading-tight print:hidden">
                                Share your unique QR code with customers to start collecting points and growing your business.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-gray-50 p-4 rounded-2xl border-2 border-dashed border-gray-200">
                                <h3 className="font-display font-bold text-dark mb-3 flex items-center gap-2">
                                    <ImageIcon className="w-5 h-5" /> Download Options
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={handleDownloadPNG}
                                        className="relative overflow-hidden bg-white p-4 rounded-2xl border-[3px] border-dark shadow-cartoon hover:bg-gray-50 active:translate-y-1 active:shadow-none transition-all group text-center"
                                    >
                                        <div className="mx-auto w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                                            <ImageIcon className="w-5 h-5 text-primary" />
                                        </div>
                                        <span className="font-display font-black text-dark block">PNG</span>
                                        <span className="text-xs text-gray-500">High Quality</span>
                                    </button>

                                    <button
                                        onClick={handlePrint}
                                        className="relative overflow-hidden bg-white p-4 rounded-2xl border-[3px] border-dark shadow-cartoon hover:bg-gray-50 active:translate-y-1 active:shadow-none transition-all group text-center"
                                    >
                                        <div className="mx-auto w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mb-2">
                                            <Printer className="w-5 h-5 text-secondary" />
                                        </div>
                                        <span className="font-display font-black text-dark block">Print</span>
                                        <span className="text-xs text-gray-500">PDF / Poster</span>
                                    </button>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-2xl border-2 border-dashed border-gray-200">
                                <h3 className="font-display font-bold text-dark mb-3 flex items-center gap-2">
                                    <Code className="w-5 h-5" /> Direct Link
                                </h3>
                                <div className="relative">
                                    <div className="absolute inset-0 bg-dark rounded-xl translate-y-1 translate-x-1"></div>
                                    <div className="relative bg-white border-[3px] border-dark rounded-xl flex items-center overflow-hidden">
                                        <input 
                                            type="text" 
                                            readOnly 
                                            value={qrUrl} 
                                            className="w-full py-3 px-4 border-none bg-transparent font-mono text-sm text-dark focus:ring-0" 
                                        />
                                        <button
                                            onClick={handleCopyLink}
                                            className="p-2 hover:bg-gray-100 text-dark transition-colors"
                                            title="Copy to clipboard"
                                        >
                                            <Copy className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                                <p className="mt-2 text-xs text-gray-500">
                                    Share this link directly with customers or add it to your website.
                                </p>
                            </div>

                            <div className="pt-2">
                                <Link 
                                    to="/dashboard" 
                                    className="inline-flex items-center gap-2 text-gray-600 hover:text-dark font-medium transition-colors"
                                >
                                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - QR Code */}
                    <div className="md:w-1/2 flex flex-col items-center justify-center p-4 md:p-8 border-2 border-dashed border-gray-200 rounded-2xl bg-white">
                        <div className="relative group" ref={qrRef}>
                            <div className="absolute inset-0 bg-secondary/20 rounded-2xl transform rotate-3 scale-105 -z-10 print:hidden"></div>
                            <div className="bg-white p-6 rounded-2xl border-[3px] border-dark relative transform -rotate-1 group-hover:rotate-0 transition-transform duration-300 print:rotate-0 print:border-4 print:shadow-none">
                                <div className="bg-white p-3 rounded-lg border-2 border-dashed border-gray-200 print:border-none">
                                    {slug ? (
                                        <div className="w-[240px] h-[240px] flex items-center justify-center">
                                            <QRCodeSVG
                                                value={qrUrl}
                                                size={220}
                                                fgColor="#000000"
                                                bgColor="#FFFFFF"
                                                level="Q"
                                                includeMargin={false}
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-60 h-60 bg-gray-100 animate-pulse rounded-md" />
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 text-center">
                            <h3 className="font-display font-black text-xl text-dark mb-1">{businessName || 'Your Business'}</h3>
                            <p className="text-gray-500 text-sm">Scan to join our loyalty program</p>
                        </div>
                    </div>
                </div>
            </div>

            <Toaster closeButton={false} position="top-center" />
            {/* Print styles */}
            <style>{`
                @media print {
                    @page { 
                        margin: 0; 
                        size: auto;
                    }
                    
                    body { 
                        background: white !important;
                        -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                    }
                    
                    /* Hide everything except the QR card */
                    body > *:not(#root) { 
                        display: none !important; 
                    }
                    
                    #root { 
                        display: block !important;
                        height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    
                    /* Reset container styles for print */
                    .flex-col, .md\:flex-row, .p-6, .md\:p-8, .gap-8 {
                        display: flex !important;
                        padding: 0 !important;
                        gap: 0 !important;
                        max-width: none !important;
                        width: 100% !important;
                        height: 100% !important;
                    }
                    
                    /* Hide left column in print */
                    .md\:w-1/2:first-child {
                        display: none !important;
                    }
                    
                    /* Center QR code on page */
                    .md\:w-1/2:last-child {
                        width: 100% !important;
                        max-width: 100% !important;
                        height: 100% !important;
                        display: flex !important;
                        align-items: center;
                        justify-content: center;
                        border: none !important;
                        padding: 0 !important;
                        margin: 0 !important;
                    }
                    
                    /* Make QR code larger for print */
                    .group svg {
                        width: 400px !important;
                        height: 400px !important;
                        max-width: 100% !important;
                        max-height: 100% !important;
                    }
                    
                    /* Hide decorative elements */
                    .print\:hidden,
                    .absolute, 
                    .relative:not(.group), 
                    .transform, 
                    .-z-10, 
                    .bg-secondary/20, 
                    .border-dashed,
                    .border-2,
                    .border-\[3px\] {
                        display: none !important;
                    }
                    
                    /* Ensure QR is visible */
                    .bg-white {
                        background-color: white !important;
                    }
                    
                    /* Center text below QR */
                    .text-center {
                        text-align: center !important;
                        margin-top: 1.5rem;
                    }
                    
                    /* Make text larger for print */
                    .text-xl {
                        font-size: 1.5rem !important;
                        line-height: 2rem !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default QrDownload;
