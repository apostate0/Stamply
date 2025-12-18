import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, Menu, X } from 'lucide-react';

const NotFound: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="font-display bg-lime-punch text-dark-accent overflow-x-hidden min-h-screen">
      <div className="relative flex min-h-screen flex-col">
        {/* Header from Landing Page */}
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
                  <Link to="/" className="text-text-main dark:text-gray-300 hover:text-primary-dark font-display font-bold text-xl hover:underline decoration-wavy decoration-2 underline-offset-4 decoration-accent transition-all">Home</Link>
                  <a href="#features" className="text-text-main dark:text-gray-300 hover:text-primary-dark font-display font-bold text-xl hover:underline decoration-wavy decoration-2 underline-offset-4 decoration-accent transition-all">Features</a>
                  <a href="#pricing" className="text-text-main dark:text-gray-300 hover:text-primary-dark font-display font-bold text-xl hover:underline decoration-wavy decoration-2 underline-offset-4 decoration-accent transition-all">Pricing</a>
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
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="font-display font-black text-4xl text-black hover:text-primary transition-colors">Home</Link>
              <a href="#features" onClick={() => setIsMenuOpen(false)} className="font-display font-black text-4xl text-black hover:text-primary transition-colors">Features</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="font-display font-black text-4xl text-black hover:text-primary transition-colors">Pricing</a>
              <hr className="border-2 border-gray-100 w-full" />
              <div className="flex flex-col gap-4 w-full">
                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="w-full py-4 rounded-2xl border-[3px] border-black font-display font-bold text-xl hover:bg-gray-50 text-black">Log In</Link>
                <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="w-full py-4 rounded-2xl bg-accent border-[3px] border-black font-display font-bold text-xl shadow-[4px_4px_0px_0px_#000] text-black">
                  Sign Up
                </Link>
              </div>
            </nav>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center relative px-4 py-12 lg:py-24 overflow-hidden bg-lime-punch">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-15 pointer-events-none" style={{backgroundImage: "radial-gradient(circle, #000 3px, transparent 3.5px)", backgroundSize: "32px 32px"}}></div>
          
          {/* Decorative elements */}
          <div className="absolute top-[10%] left-[2%] text-white -rotate-12 select-none pointer-events-none drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
            <span className="material-symbols-outlined text-9xl" style={{fontVariationSettings: "'FILL' 1, 'wght' 700", WebkitTextStroke: "3px black"}}>
              star
            </span>
          </div>
          <div className="absolute bottom-[10%] right-[3%] text-[#ff6b6b] rotate-15 select-none pointer-events-none drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
            <span className="material-symbols-outlined text-[10rem]" style={{fontVariationSettings: "'FILL' 1, 'wght' 700", WebkitTextStroke: "3px black"}}>
              sentiment_very_dissatisfied
            </span>
          </div>
          <div className="absolute top-[20%] right-[15%] text-primary rotate-45 select-none pointer-events-none drop-shadow-[3px_3px_0_rgba(0,0,0,1)] opacity-80">
            <span className="material-symbols-outlined text-7xl" style={{fontVariationSettings: "'FILL' 1, 'wght' 700", WebkitTextStroke: "2px black"}}>
              category
            </span>
          </div>

          <div className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-center gap-10 lg:gap-24 max-w-7xl w-full">
            {/* Left side content */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-8 max-w-xl">
              <div className="relative inline-block">
                <h1 className="text-[8rem] sm:text-[10rem] lg:text-[12rem] font-black text-primary tracking-[-0.02em] leading-[0.8] drop-shadow-[8px_8px_0_rgba(0,0,0,1)] select-none" style={{WebkitTextStroke: "4px black"}}>
                  <span className="inline-block mx-[-0.05em]">4</span>
                  <span className="inline-block mx-[-0.05em]">0</span>
                  <span className="inline-block mx-[-0.05em]">4</span>
                </h1>
                <div className="absolute top-0 right-0 lg:-right-8 rotate-12 bg-white border-4 border-black px-4 py-2 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] transform translate-y-4">
                  <span className="font-black text-xl uppercase tracking-widest">Whoops!</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-black text-black leading-none uppercase italic tracking-tight drop-shadow-sm">
                  Monster Confusion!
                </h2>
                <div className="bg-white border-4 border-black p-6 rounded-[2rem] shadow-[4px_4px_0_0_rgba(0,0,0,1)] w-full transform -rotate-1 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-[#ff6b6b] border-2 border-black -rotate-2"></div>
                  <p className="text-xl text-black font-bold leading-tight">
                    Looks like our friendly stamp monster got lost in the layers. The page you're looking for has wandered off the grid.
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full pt-2">
                <button 
                  onClick={() => navigate('/')}
                  className="w-full cursor-pointer flex items-center justify-center rounded-2xl h-16 px-8 bg-black border-2 border-black text-white text-lg font-black uppercase tracking-wide hover:bg-[#333] hover:-translate-y-1 transition-all shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]"
                >
                  <span className="material-symbols-outlined mr-3">home</span>
                  Go Home
                </button>
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="w-full cursor-pointer flex items-center justify-center rounded-2xl h-16 px-8 bg-accent border-2 border-black text-black text-lg font-black uppercase tracking-wide hover:bg-yellow-300 hover:-translate-y-1 transition-all shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]"
                >
                  <span className="material-symbols-outlined mr-3">dashboard</span>
                  Dashboard
                </button>
              </div>
            </div>

            {/* Right side - Empty circle (monster removed) */}
            <div className="relative group">
              <div className="absolute inset-0 bg-black rounded-full translate-x-4 translate-y-4"></div>
              <div className="absolute inset-0 bg-[#ff6b6b] rounded-full border-4 border-black translate-x-2 translate-y-2"></div>
              <div className="relative w-72 h-72 md:w-96 md:h-96 bg-white rounded-full border-4 border-black overflow-hidden flex items-center justify-center shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
                {/* Empty placeholder for future content */}
                <div className="text-gray-400 text-6xl font-black">?</div>
              </div>
              
              {/* Question mark bubble */}
              <div className="absolute -top-4 -right-4 bg-primary border-4 border-black p-4 rounded-2xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] rotate-12 flex items-center justify-center w-24 h-24 z-20">
                <span className="material-symbols-outlined text-6xl text-black font-black" style={{fontVariationSettings: "'FILL' 1, 'wght' 700"}}>
                  question_mark
                </span>
              </div>
              
              {/* Lost? bubble */}
              <div className="absolute bottom-4 -left-8 bg-white border-4 border-black px-5 py-3 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] rotate-[-8deg] z-20">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-3xl">wrong_location</span>
                  <span className="font-black text-lg uppercase">Lost?</span>
                </div>
              </div>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
};

export default NotFound;
