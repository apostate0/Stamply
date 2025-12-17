import { Star } from 'lucide-react';

export const Logo = ({ className = "" }: { className?: string }) => (
    <div className={`w-10 h-10 bg-black rounded-xl flex items-center justify-center -rotate-6 shadow-[3px_3px_0px_0px_#A3E635] ${className}`}>
        <Star className="text-white w-6 h-6 fill-current" />
    </div>
);
