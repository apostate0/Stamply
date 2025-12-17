<!-- Merchant Login -->
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Stamply - Merchant Login</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,typography"></script>
<link href="https://fonts.googleapis.com/css2?family=Fredoka+One&amp;family=Nunito:wght@400;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet"/>
<script>
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        primary: "#373B4D", // Dark grey from logo for primary actions/text
                        secondary: "#B8C0FF", // Light blue from logo
                        accent: "#B4F56E", // Bright green from logo
                        "accent-shadow": "#8CCF52", // Darker green shadow
                        "background-light": "#F0FDF4", // Very light green for better readability
                        "background-dark": "#1F2937", // Standard dark mode background
                        "card-light": "#FFFFFF",
                        "card-dark": "#374151",
                    },
                    fontFamily: {
                        display: ["'Fredoka One'", "cursive"], // Playful font for headings
                        body: ["'Nunito'", "sans-serif"], // Rounded, friendly sans-serif for body
                    },
                    borderRadius: {
                        DEFAULT: "1rem",
                        'xl': "1.5rem",
                        '2xl': "2rem",
                    },
                    boxShadow: {
                        'cartoon': '4px 4px 0px 0px #373B4D',
                        'cartoon-hover': '2px 2px 0px 0px #373B4D',
                        'cartoon-dark': '4px 4px 0px 0px #B4F56E',
                    }
                },
            },
        };
    </script>
<style>::-webkit-scrollbar {
            width: 10px;
        }
        ::-webkit-scrollbar-track {
            background: #f1f1f1;
        }
        ::-webkit-scrollbar-thumb {
            background: #373B4D;
            border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #555;
        }
        .stamply-bg-pattern {
            background-color: #B4F56E;
            background-image: radial-gradient(#8CCF52 20%, transparent 20%),
                              radial-gradient(#8CCF52 20%, transparent 20%);
            background-size: 40px 40px;
            background-position: 0 0, 20px 20px;
        }
        .dark .stamply-bg-pattern {
            background-color: #111827;
            background-image: radial-gradient(#1F2937 20%, transparent 20%),
                              radial-gradient(#1F2937 20%, transparent 20%);
        }
    </style>
</head>
<body class="font-body min-h-screen flex items-center justify-center transition-colors duration-300 stamply-bg-pattern dark:bg-background-dark p-4">
<div class="w-full max-w-5xl bg-card-light dark:bg-card-dark rounded-3xl shadow-cartoon dark:shadow-[0_0_20px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col md:flex-row relative">
<div class="absolute top-4 left-4 text-accent dark:text-accent opacity-20 transform -rotate-12 pointer-events-none">
<span class="material-icons-round text-6xl">star</span>
</div>
<div class="absolute bottom-4 right-4 text-secondary opacity-40 transform rotate-12 pointer-events-none">
<span class="material-icons-round text-8xl">star</span>
</div>
<div class="hidden md:flex md:w-1/2 bg-accent dark:bg-gray-800 flex-col items-center justify-center p-12 relative overflow-hidden">
<div class="absolute w-64 h-64 bg-white/30 dark:bg-white/5 rounded-full blur-3xl"></div>
<div class="relative z-10 text-center">
<div class="mb-6 transform hover:scale-105 transition-transform duration-300">
<img alt="Stamply Logo" class="w-48 h-48 object-contain drop-shadow-xl mx-auto rounded-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuARxeS9ieI2tY9eW4hc6RxhQ-0UvRYs46BzjMGn6iPBh8Sg2Ut9Mm8gOmKEutXR8Z_bVOKYfgXMtezaoeCZWTLGoh-8DI3gcRfy-BYdmaEPIhCyjQgx0s0429Kf06iwSe14AJ_Hmwv-4nnepuELxKq29xaK6BCgdC5my0GHX6G-hxdbuB4P5KCesPoPU7oLz-A0u88J0zN1ZuZhv6_iPSbUbLQTAcbI8M8Fm9c-B3devDQ9NY9kaL67TbESjDIti7YJ_IEGTfmo7YDo"/>
</div>
<h2 class="font-display text-4xl text-primary dark:text-accent mb-2 tracking-wide">Welcome Back!</h2>
<p class="text-primary/80 dark:text-gray-300 font-semibold text-lg">Manage your digital punch cards and delight your customers.</p>
</div>
<div class="mt-8 flex space-x-2">
<span class="w-3 h-3 bg-primary/20 dark:bg-white/20 rounded-full"></span>
<span class="w-3 h-3 bg-primary/40 dark:bg-white/40 rounded-full"></span>
<span class="w-3 h-3 bg-primary dark:bg-accent rounded-full"></span>
</div>
</div>
<div class="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-10">
<div class="md:hidden flex justify-center mb-8">
<img alt="Stamply Logo" class="w-24 h-24 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0gamO6F0Mc548Yrzq_m35SkkpSSsG7gWGLqOxYj2ojV7agcvIiMCnsxAM_LkMoQrMjBM4ZQVt_Rjyh7Hj8TmSzCmSdVFh_nZ1njm8yalmgAUNFDHsib_uvzNHwqxFjsvynE8VBFFDk7P_v6rGYUHL5LhwsAUb55qMOLp8fCNxobB9I5U4WaCsTM9HQSqxVKJNY2Dwy81OZSGanOOuqhbvTK7o_2Hn6ZUv4SWndvY5w5ptKb3YLQN3s3QDW-e1-UV7UYjI4M8Himlc"/>
</div>
<div class="mb-8">
<h1 class="font-display text-3xl md:text-4xl text-primary dark:text-white mb-2">Merchant Login</h1>
<p class="text-gray-500 dark:text-gray-400 font-medium">Please enter your details to access your dashboard.</p>
</div>
<form action="#" class="space-y-6">
<div class="group">
<label class="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 ml-1" for="email">Email Address</label>
<div class="relative">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
<span class="material-icons-round text-gray-400 group-focus-within:text-secondary">email</span>
</div>
<input class="block w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-700 border-2 border-transparent focus:border-secondary focus:ring-0 focus:bg-white dark:focus:bg-gray-800 rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 transition-all font-semibold shadow-sm hover:bg-gray-100 dark:hover:bg-gray-600" id="email" name="email" placeholder="merchant@stamply.com" required="" type="email"/>
</div>
</div>
<div class="group">
<div class="flex items-center justify-between mb-2 ml-1">
<label class="block text-sm font-bold text-gray-700 dark:text-gray-300" for="password">Password</label>
<a class="text-sm font-bold text-primary dark:text-secondary hover:underline decoration-2 decoration-wavy decoration-accent" href="#">Forgot Password?</a>
</div>
<div class="relative">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
<span class="material-icons-round text-gray-400 group-focus-within:text-secondary">lock</span>
</div>
<input class="block w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-700 border-2 border-transparent focus:border-secondary focus:ring-0 focus:bg-white dark:focus:bg-gray-800 rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 transition-all font-semibold shadow-sm hover:bg-gray-100 dark:hover:bg-gray-600" id="password" name="password" placeholder="••••••••" required="" type="password"/>
</div>
</div>
<button class="w-full flex items-center justify-center py-4 px-4 bg-primary text-white font-display text-xl rounded-2xl shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-0.5 active:translate-y-1 transition-all duration-150 transform" type="submit">
                    Log In
                    <span class="material-icons-round ml-2">login</span>
</button>
</form>
<div class="mt-8 text-center">
<p class="text-gray-600 dark:text-gray-400 font-medium">
                    Don't have an account yet? 
                    <a class="text-primary dark:text-accent font-bold hover:underline decoration-2 decoration-secondary ml-1" href="#">Register your store</a>
</p>
</div>
<div class="mt-12 pt-6 border-t border-gray-100 dark:border-gray-700">
<div class="flex justify-center space-x-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
<div class="h-8 w-24 bg-gray-200 dark:bg-gray-600 rounded-full animate-pulse"></div>
<div class="h-8 w-16 bg-gray-200 dark:bg-gray-600 rounded-full animate-pulse"></div>
<div class="h-8 w-20 bg-gray-200 dark:bg-gray-600 rounded-full animate-pulse"></div>
</div>
</div>
</div>
</div>
<button class="fixed bottom-6 right-6 bg-white dark:bg-gray-800 text-primary dark:text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform z-50 border-2 border-primary dark:border-gray-600" onclick="document.documentElement.classList.toggle('dark')">
<span class="material-icons-round block dark:hidden">dark_mode</span>
<span class="material-icons-round hidden dark:block">light_mode</span>
</button>

</body></html>

<!-- Merchant Signup -->
<!DOCTYPE html>
<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Merchant Signup - Stamply</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;500;600;700&amp;family=Nunito:wght@400;500;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#C4F469","primary-hover": "#b0e050",
                        "secondary": "#C8D0F8","dark-grey": "#3C4048","dark-grey-hover": "#2b2e33",
                        "background-light": "#fefefe",
                        "surface-light": "#ffffff",
                        "text-main": "#3C4048",
                        "text-muted": "#6b7280",
                    },
                    fontFamily: {
                        "display": ["Fredoka", "sans-serif"],
                        "body": ["Nunito", "sans-serif"],
                    },
                    borderRadius: {
                        "DEFAULT": "0.5rem", 
                        "lg": "1rem", 
                        "xl": "1.5rem", 
                        "2xl": "2rem",
                        "3xl": "2.5rem",
                        "full": "9999px"
                    },
                    boxShadow: {
                        'cartoon': '4px 4px 0px 0px #3C4048',
                        'cartoon-sm': '2px 2px 0px 0px #3C4048',
                        'cartoon-hover': '2px 2px 0px 0px #3C4048',
                        'cartoon-active': '0px 0px 0px 0px #3C4048',
                    }
                },
            },
        }
    </script>
<style>::-webkit-scrollbar {
        width: 8px;
    }
    ::-webkit-scrollbar-track {
        background: #f1f1f1; 
    }
    ::-webkit-scrollbar-thumb {
        background: #c1c1c1; 
        border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
        background: #a8a8a8; 
    }
</style>
</head>
<body class="bg-primary/20 font-body text-text-main antialiased selection:bg-primary selection:text-dark-grey">
<div class="relative min-h-screen flex w-full">
<div class="hidden lg:flex lg:w-1/2 xl:w-5/12 flex-col justify-between bg-primary relative overflow-hidden p-12 border-r-4 border-dark-grey">
<div class="z-10 flex items-center gap-3">
<div class="size-10 text-dark-grey">
<svg class="w-full h-full drop-shadow-sm" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
<path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor" stroke="white" stroke-width="3"></path>
<path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
</svg>
</div>
<h2 class="text-dark-grey text-3xl font-display font-bold tracking-tight drop-shadow-sm">STAMPLY</h2>
</div>
<div class="z-10 flex flex-col gap-8 mt-8">
<div class="relative">
<h1 class="font-display text-5xl xl:text-6xl font-black leading-[1.1] text-dark-grey">
                    Grow Customer <br/>
<span class="inline-block relative">
<span class="relative z-10 text-surface-light">Loyalty</span>
<span class="absolute -bottom-2 -left-2 -right-2 h-6 bg-secondary rounded-full -rotate-2 z-0 opacity-80"></span>
</span> 
                    with Stamply
                </h1>
</div>
<p class="text-xl text-dark-grey/80 font-bold max-w-md font-body leading-relaxed">
                Create your merchant account in seconds and start rewarding your loyal customers today!
            </p>
<div class="bg-white/40 backdrop-blur-sm p-4 rounded-2xl border-2 border-dark-grey shadow-cartoon-sm inline-flex flex-col gap-3 w-fit">
<div class="flex items-center gap-4">
<div class="flex -space-x-3">
<div class="relative w-12 h-12 rounded-full border-2 border-dark-grey overflow-hidden bg-secondary" data-alt="Portrait of a smiling young woman">
<img alt="User Avatar 1" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHvgpC1RzHdcHNg_8UtBlzTz8wWKL8LDtlaDkrrhswCZKdAuYgG8oddsY3kZ2UeAiRfZpOu9NHE6mUNGw4Al6kFmID3_s0Zq974CRU18g3inAimFClffV7VCYKmY-JNvV7mgGlschJJgeeaui41clHs-IuIj9jVaa9TyZK-Jt159sxfxU6pxwfHGUcM7-Ev4N2VyO31uaddo9zgZkJmBYsIG5TOjBJ2w2Yf16u4Km7hvo-ddlafchkR272EbcC0aDuVnuv-jCAe4zN"/>
</div>
<div class="relative w-12 h-12 rounded-full border-2 border-dark-grey overflow-hidden bg-primary" data-alt="Portrait of a man with glasses">
<img alt="User Avatar 2" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBS8M_vazLR5e5ULr8aMUjf-mxUvlkaSGm-PBSgVquFQK3hukDPJ7_kgt5stY8VCbxwb6kN7C4Syr4gOFtnzyyXMBT2Y_fTL4b_kV2DVG_mtMjCL8Ec4Xo_mbhFJ2OgUVhu1q0cTAAKmeNbEpNqA8-t7uZn6I-qbFdnHyjHee1jaz2Drosvodd8GCjVW9_cp8Ljm-4izXQGT9a3LFnxOtI7zUry_IUEhfIuebywBNHDXGK27jm5MXi_kru51WGwt9JPsFaFrpHIwkcD"/>
</div>
<div class="relative w-12 h-12 rounded-full border-2 border-dark-grey overflow-hidden bg-white" data-alt="Portrait of a woman in business attire">
<img alt="User Avatar 3" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAPe0JLNLOy1Ym6KeeUoXVT7R8Jdq6Rw9nt1WDpWBk3vOwnt4lcOV1pWwD9kiZrUaXUqFRzzYu58lwLPxWYUq8Ttvnz-8hdJSogsPbz6bBTpzzM4MJ0XMnHV_mMxrPHtqG-4VOBHyKME3Stv2VzS1J50G7Sc5hk-ggcoPkrF8XIiTz7xGT08qEyYwQFJqq0FoOpku5eoESoiYcecmuYRjNnyvx7ccKjIHvw5QiJE0WaXQDudMO7_E0nTmx2WNT8ftrj59R250fF0WD"/>
</div>
<div class="relative w-12 h-12 rounded-full border-2 border-dark-grey overflow-hidden bg-dark-grey text-white flex items-center justify-center text-sm font-bold font-display">
                            +2k
                        </div>
</div>
<div>
<span class="block text-lg font-black text-dark-grey font-display">Join the club!</span>
<span class="text-sm font-bold text-dark-grey/70">2,000+ happy merchants</span>
</div>
</div>
</div>
</div>
<div class="relative w-full h-64 mt-8 rounded-3xl overflow-hidden shadow-cartoon border-4 border-dark-grey bg-secondary group cursor-pointer" data-alt="Abstract illustration of a digital loyalty card interface">
<img alt="Merchant using tablet for loyalty program" class="w-full h-full object-cover opacity-100 group-hover:scale-110 transition-transform duration-700 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3qOyGYC_5A7eQAv7UOtD7NGCeFSpmWE0hyv5umGSPHd_zfVoIu61BsMtV_iSOsTa_kUmPRNwmL-IkCkOT8jKYd1cpYEvmitFz2lprF1bs0dUROwOCszr3DQRhwiDL58cX4yhWWPHeooKHIXifQ6PM0pndPTWXqNuP_2UzUdx2xKrQR66KACY2uNAfhlY2172thdXcL9utYtJ7AgF6bZOg-RC7GBK6SSW-qbQ-v0Xi2PNX_5LgNu4GktztotKAisLBq4RB97xR4jC4"/>
<div class="absolute inset-0 bg-gradient-to-t from-dark-grey/90 via-transparent to-transparent"></div>
<div class="absolute bottom-6 left-6 text-white">
<div class="bg-primary text-dark-grey text-xs font-black px-2 py-1 rounded-md inline-block mb-2 shadow-sm border border-dark-grey">FEATURE</div>
<div class="font-display font-black text-2xl drop-shadow-md">Digital Punch Cards</div>
</div>
</div>
<div class="absolute top-1/4 right-[-10%] w-64 h-64 bg-secondary/50 rounded-full blur-2xl pointer-events-none mix-blend-multiply"></div>
<div class="absolute bottom-1/4 left-[-10%] w-80 h-80 bg-white/30 rounded-full blur-3xl pointer-events-none"></div>
</div>
<div class="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-24 overflow-y-auto bg-white relative">
<div class="absolute inset-0 opacity-[0.03] pointer-events-none" style="background-image: radial-gradient(#3C4048 2px, transparent 2px); background-size: 24px 24px;"></div>
<div class="lg:hidden w-full flex items-center justify-center mb-8 gap-2">
<div class="size-8 text-primary">
<svg class="w-full h-full drop-shadow-[2px_2px_0px_rgba(60,64,72,1)] text-primary fill-current" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
<path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" stroke="#3C4048" stroke-width="4"></path>
</svg>
</div>
<span class="font-display font-black text-3xl tracking-tight text-dark-grey">STAMPLY</span>
</div>
<div class="w-full max-w-[480px] space-y-8 relative z-10">
<div class="space-y-2 text-center lg:text-left">
<h2 class="text-4xl font-display font-black tracking-tight text-dark-grey">Create Account</h2>
<p class="text-lg text-text-muted font-medium">Get started with your free <span class="text-dark-grey font-bold bg-secondary/30 px-2 py-0.5 rounded-md">14-day trial</span>.</p>
</div>
<form class="space-y-6">
<div class="space-y-2">
<label class="block text-base font-bold text-dark-grey ml-1" for="business-name">Business Name</label>
<div class="relative group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-muted group-focus-within:text-dark-grey transition-colors">
<span class="material-symbols-outlined text-[24px]">storefront</span>
</div>
<input class="block w-full pl-12 rounded-xl border-2 border-gray-200 bg-gray-50 text-dark-grey placeholder:text-gray-400 focus:ring-0 focus:border-dark-grey focus:bg-white focus:shadow-cartoon-sm h-14 transition-all duration-200 font-bold" id="business-name" placeholder="e.g. Joe's Coffee" type="text"/>
</div>
</div>
<div class="space-y-2">
<label class="block text-base font-bold text-dark-grey ml-1" for="email">Work Email</label>
<div class="relative group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-muted group-focus-within:text-dark-grey transition-colors">
<span class="material-symbols-outlined text-[24px]">mail</span>
</div>
<input class="block w-full pl-12 rounded-xl border-2 border-gray-200 bg-gray-50 text-dark-grey placeholder:text-gray-400 focus:ring-0 focus:border-dark-grey focus:bg-white focus:shadow-cartoon-sm h-14 transition-all duration-200 font-bold" id="email" placeholder="name@business.com" type="email"/>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
<div class="space-y-2">
<label class="block text-base font-bold text-dark-grey ml-1" for="password">Password</label>
<div class="relative group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-muted group-focus-within:text-dark-grey transition-colors">
<span class="material-symbols-outlined text-[24px]">lock</span>
</div>
<input class="block w-full pl-12 pr-10 rounded-xl border-2 border-gray-200 bg-gray-50 text-dark-grey placeholder:text-gray-400 focus:ring-0 focus:border-dark-grey focus:bg-white focus:shadow-cartoon-sm h-14 transition-all duration-200 font-bold" id="password" placeholder="Min 8 chars" type="password"/>
<button class="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-dark-grey transition-colors" type="button">
<span class="material-symbols-outlined text-[24px]">visibility_off</span>
</button>
</div>
</div>
<div class="space-y-2">
<label class="block text-base font-bold text-dark-grey ml-1" for="confirm-password">Confirm</label>
<div class="relative group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-muted group-focus-within:text-dark-grey transition-colors">
<span class="material-symbols-outlined text-[24px]">lock_reset</span>
</div>
<input class="block w-full pl-12 rounded-xl border-2 border-gray-200 bg-gray-50 text-dark-grey placeholder:text-gray-400 focus:ring-0 focus:border-dark-grey focus:bg-white focus:shadow-cartoon-sm h-14 transition-all duration-200 font-bold" id="confirm-password" placeholder="Repeat" type="password"/>
</div>
</div>
</div>
<div class="flex items-start gap-3 pt-2 bg-secondary/10 p-4 rounded-xl border-2 border-transparent hover:border-secondary/30 transition-colors">
<div class="flex h-6 items-center">
<input class="h-5 w-5 rounded border-2 border-dark-grey text-dark-grey focus:ring-offset-0 focus:ring-0 checked:bg-dark-grey cursor-pointer" id="terms" name="terms" type="checkbox"/>
</div>
<div class="text-sm leading-6">
<label class="font-bold text-text-muted" for="terms">
                            I agree to the <a class="font-black text-dark-grey hover:underline decoration-secondary decoration-4 underline-offset-2" href="#">Terms of Service</a> and <a class="font-black text-dark-grey hover:underline decoration-secondary decoration-4 underline-offset-2" href="#">Privacy Policy</a>.
                        </label>
</div>
</div>
<button class="group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 bg-dark-grey text-white text-lg font-display font-bold leading-normal tracking-wide transition-all shadow-cartoon hover:shadow-cartoon-hover hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-cartoon-active mt-6" type="button">
<span class="truncate mr-2 relative z-10">Sign Up Now</span>
<span class="material-symbols-outlined text-[24px] transition-transform group-hover:translate-x-1 relative z-10">arrow_forward</span>
<div class="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
</button>
</form>
<div class="relative py-2">
<div aria-hidden="true" class="absolute inset-0 flex items-center">
<div class="w-full border-t-2 border-gray-100"></div>
</div>
<div class="relative flex justify-center">
<span class="bg-white px-4 text-sm font-black text-text-muted tracking-widest uppercase">or</span>
</div>
</div>
<div class="text-center bg-gray-50 rounded-xl p-4 border-2 border-dashed border-gray-200">
<p class="text-base text-text-muted font-bold">
                    Already a partner? 
                    <a class="font-black text-dark-grey hover:text-primary-hover underline decoration-primary decoration-4 underline-offset-2 transition-all" href="#">Log In Here</a>
</p>
</div>
</div>
<div class="mt-auto pt-10 text-center text-xs font-bold text-text-muted/50">
            © 2024 Stamply Inc. All rights reserved.
        </div>
</div>
</div>
</body></html>

<!-- Merchant Dashboard -->
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Stamply - Merchant Dashboard</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;500;600;700&amp;family=Nunito:wght@400;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script>
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              primary: "#374151", // Dark Grey from logo
              secondary: "#B4C5FE", // Light Blue from logo star stroke
              accent: "#A7F3D0", // Lighter green
              "stamply-green": "#B6F26D", // Bright green
              "stamply-dark": "#2D3342", // Darker shade
              "stamply-outline": "#2D3342", // For cartoon borders
              "background-light": "#F0FDF4", // Very light green tint for fun background
              "background-dark": "#111827", 
              "card-light": "#FFFFFF",
              "card-dark": "#1F2937",
            },
            fontFamily: {
              display: ["Fredoka", "sans-serif"], 
              body: ["Nunito", "sans-serif"],
            },
            borderRadius: {
              DEFAULT: "1rem",
              'xl': "1.5rem",
              '2xl': "2rem",
              '3xl': "3rem", // More dramatic curves
            },
            boxShadow: {
              'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
              'fun': '6px 6px 0px 0px #2D3342', // Bold, hard shadow for cartoon effect
              'fun-hover': '3px 3px 0px 0px #2D3342', // Pressed state
              'fun-sm': '3px 3px 0px 0px #2D3342',
            },
            borderWidth: {
                '3': '3px',
            }
          },
        },
      };
    </script>
<style>
        ::-webkit-scrollbar {
            width: 10px;
        }
        ::-webkit-scrollbar-track {
            background: #F3F4F6; 
        }
        ::-webkit-scrollbar-thumb {
            background: #B6F26D; 
            border: 3px solid #2D3342;
            border-radius: 99px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #A7F3D0; 
        }
        .cartoon-border {
            border: 3px solid #2D3342;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark font-body text-gray-800 dark:text-gray-100 min-h-screen transition-colors duration-200 selection:bg-stamply-green selection:text-stamply-dark">
<div class="flex h-screen overflow-hidden">
<aside class="w-72 flex-shrink-0 hidden md:flex flex-col bg-card-light dark:bg-card-dark cartoon-border border-l-0 border-y-0 h-full z-20">
<div class="p-8 flex items-center justify-center">
<div class="flex flex-col items-center group cursor-pointer">
<div class="w-16 h-16 relative mb-2 transition-transform transform group-hover:scale-110 duration-300">
<span class="material-symbols-outlined text-[4rem] text-stamply-dark absolute top-0 left-0" style="font-variation-settings: 'FILL' 1; filter: drop-shadow(4px 4px 0px #B6F26D);">star</span>
<span class="material-symbols-outlined text-[2.5rem] text-secondary absolute top-3 left-3" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<h1 class="text-4xl font-black font-display text-stamply-dark dark:text-stamply-green tracking-wide mt-2 drop-shadow-[2px_2px_0_rgba(182,242,109,1)]">STAMPLY</h1>
</div>
</div>
<nav class="flex-1 px-6 space-y-3 mt-4 overflow-y-auto">
<a class="flex items-center px-4 py-3 bg-stamply-green text-stamply-dark cartoon-border rounded-2xl font-bold shadow-fun transition-all transform hover:-translate-y-1" href="#">
<span class="material-symbols-outlined mr-3" style="font-variation-settings: 'FILL' 1;">dashboard</span>
                    Dashboard
                </a>
<a class="flex items-center px-4 py-3 text-gray-600 dark:text-gray-300 hover:bg-secondary/30 hover:text-stamply-dark rounded-2xl font-bold transition-all border-2 border-transparent hover:border-stamply-dark" href="#">
<span class="material-symbols-outlined mr-3 font-bold">qr_code_scanner</span>
                    QR Scanner
                </a>
<a class="flex items-center px-4 py-3 text-gray-600 dark:text-gray-300 hover:bg-secondary/30 hover:text-stamply-dark rounded-2xl font-bold transition-all border-2 border-transparent hover:border-stamply-dark" href="#">
<span class="material-symbols-outlined mr-3 font-bold">group</span>
                    Customers
                </a>
<a class="flex items-center px-4 py-3 text-gray-600 dark:text-gray-300 hover:bg-secondary/30 hover:text-stamply-dark rounded-2xl font-bold transition-all border-2 border-transparent hover:border-stamply-dark" href="#">
<span class="material-symbols-outlined mr-3 font-bold">redeem</span>
                    Rewards
                </a>
<a class="flex items-center px-4 py-3 text-gray-600 dark:text-gray-300 hover:bg-secondary/30 hover:text-stamply-dark rounded-2xl font-bold transition-all border-2 border-transparent hover:border-stamply-dark" href="#">
<span class="material-symbols-outlined mr-3 font-bold">analytics</span>
                    Analytics
                </a>
</nav>
<div class="p-6 mt-auto">
<a class="flex items-center px-4 py-3 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl font-bold transition-all mb-4" href="#">
<span class="material-symbols-outlined mr-3">settings</span>
                    Settings
                </a>
<div class="flex items-center p-3 bg-white dark:bg-gray-800 rounded-2xl cartoon-border shadow-fun-sm">
<div class="w-12 h-12 rounded-full bg-secondary cartoon-border flex items-center justify-center text-stamply-dark font-black text-lg">
                        JB
                    </div>
<div class="ml-3 overflow-hidden">
<p class="text-base font-black text-gray-800 dark:text-white truncate font-display">Joe's Brew</p>
<p class="text-xs font-bold text-gray-500 dark:text-gray-400 truncate uppercase tracking-wider">Merchant</p>
</div>
</div>
</div>
</aside>
<main class="flex-1 overflow-y-auto h-full p-6 lg:p-10 relative">
<div class="md:hidden flex justify-between items-center mb-8">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-4xl text-stamply-green" style="font-variation-settings: 'FILL' 1; filter: drop-shadow(2px 2px 0px #2D3342);">star</span>
<h1 class="text-3xl font-black font-display text-stamply-dark dark:text-stamply-green">STAMPLY</h1>
</div>
<button class="text-stamply-dark dark:text-gray-300 bg-white p-2 rounded-xl cartoon-border shadow-fun-sm active:shadow-none active:translate-y-1 transition-all">
<span class="material-symbols-outlined text-3xl">menu</span>
</button>
</div>
<header class="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
<div>
<h2 class="text-4xl font-black font-display text-stamply-dark dark:text-white flex items-center gap-2">
                    Good Morning, Joe! 
                    <span class="animate-bounce inline-block">👋</span>
</h2>
<p class="text-gray-600 dark:text-gray-400 mt-2 font-bold text-lg">Let's make some customers happy today!</p>
</div>
<div class="flex items-center gap-4 w-full md:w-auto">
<button class="bg-white dark:bg-card-dark p-3 rounded-2xl cartoon-border shadow-fun active:shadow-fun-hover active:translate-y-1 text-stamply-dark dark:text-gray-300 hover:bg-gray-50 transition-all">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">notifications</span>
</button>
<button class="flex-1 md:flex-none bg-stamply-dark hover:bg-gray-800 text-white px-6 py-3 rounded-2xl font-black shadow-fun active:shadow-fun-hover active:translate-y-1 transition-all flex items-center justify-center gap-2">
<span class="material-symbols-outlined font-bold">add_circle</span>
                        New Stamp
                    </button>
</div>
</header>
<section class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
<div class="bg-stamply-green p-6 rounded-3xl cartoon-border shadow-fun relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
<div class="absolute -right-6 -top-6 opacity-20 transform rotate-12 group-hover:rotate-45 transition-transform duration-500">
<span class="material-symbols-outlined text-[10rem] text-stamply-dark">verified</span>
</div>
<div class="relative z-10">
<div class="flex items-center justify-between mb-2">
<p class="text-stamply-dark font-black text-sm uppercase tracking-wider bg-white/40 px-3 py-1 rounded-lg inline-block">Stamps Today</p>
<span class="material-symbols-outlined text-3xl text-stamply-dark animate-pulse">bolt</span>
</div>
<h3 class="text-6xl font-black font-display text-stamply-dark mt-2">124</h3>
<div class="mt-6 inline-flex items-center bg-stamply-dark px-4 py-2 rounded-xl border-2 border-transparent group-hover:border-white/20 transition-colors">
<span class="material-symbols-outlined text-stamply-green text-xl mr-2">trending_up</span>
<span class="text-sm font-bold text-white">+12% vs yesterday</span>
</div>
</div>
</div>
<div class="bg-white dark:bg-card-dark p-6 rounded-3xl cartoon-border shadow-fun relative overflow-hidden hover:-translate-y-1 transition-transform duration-300">
<div class="flex justify-between items-start mb-6">
<div>
<p class="text-gray-500 dark:text-gray-400 font-bold text-sm uppercase tracking-wider mb-2">Stamps This Week</p>
<h3 class="text-5xl font-black font-display text-stamply-dark dark:text-white">842</h3>
</div>
<div class="bg-secondary p-4 rounded-2xl cartoon-border text-stamply-dark transform rotate-3">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">calendar_today</span>
</div>
</div>
<div class="relative pt-2">
<div class="flex justify-between text-xs font-bold text-gray-500 mb-1">
<span>Progress</span>
<span>Goal: 1,200</span>
</div>
<div class="w-full bg-gray-100 dark:bg-gray-700 h-4 rounded-full overflow-hidden border-2 border-gray-200 dark:border-gray-600">
<div class="bg-secondary h-full rounded-full border-r-2 border-stamply-dark" style="width: 65%"></div>
</div>
</div>
</div>
<div class="bg-white dark:bg-card-dark p-6 rounded-3xl cartoon-border shadow-fun relative overflow-hidden hover:-translate-y-1 transition-transform duration-300">
<div class="flex justify-between items-start mb-6">
<div>
<p class="text-gray-500 dark:text-gray-400 font-bold text-sm uppercase tracking-wider mb-2">Rewards Redeemed</p>
<h3 class="text-5xl font-black font-display text-stamply-dark dark:text-white">15</h3>
</div>
<div class="bg-[#FCD34D] p-4 rounded-2xl cartoon-border text-stamply-dark transform -rotate-3">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">redeem</span>
</div>
</div>
<div class="flex flex-col space-y-2 bg-gray-50 dark:bg-gray-800 p-3 rounded-xl border-2 border-gray-100 dark:border-gray-700 border-dashed">
<span class="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase">Most popular reward:</span>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-lg text-stamply-dark">local_cafe</span>
<span class="text-sm font-black text-stamply-dark dark:text-white">Free Latte</span>
</div>
</div>
</div>
</section>
<section class="mb-12">
<h3 class="text-2xl font-black font-display text-stamply-dark dark:text-white mb-6 flex items-center gap-2">
<span class="material-symbols-outlined text-3xl text-secondary" style="font-variation-settings: 'FILL' 1;">bolt</span>
            Quick Actions
          </h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<a class="group block bg-white dark:bg-card-dark p-6 rounded-3xl cartoon-border shadow-fun hover:shadow-fun-hover hover:translate-y-1 transition-all" href="#">
<div class="flex flex-col items-center text-center">
<div class="w-16 h-16 rounded-full bg-[#E9D5FF] cartoon-border text-[#7E22CE] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform">
<span class="material-symbols-outlined text-3xl font-bold">tune</span>
</div>
<h4 class="text-xl font-black text-stamply-dark dark:text-white mb-2">Reward Config</h4>
<p class="text-sm font-semibold text-gray-500 dark:text-gray-400">Edit stamp thresholds &amp; items.</p>
</div>
</a>
<a class="group block bg-white dark:bg-card-dark p-6 rounded-3xl cartoon-border shadow-fun hover:shadow-fun-hover hover:translate-y-1 transition-all" href="#">
<div class="flex flex-col items-center text-center">
<div class="w-16 h-16 rounded-full bg-[#BFDBFE] cartoon-border text-[#1D4ED8] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:-rotate-12 transition-transform">
<span class="material-symbols-outlined text-3xl font-bold">lock</span>
</div>
<h4 class="text-xl font-black text-stamply-dark dark:text-white mb-2">Staff PINs</h4>
<p class="text-sm font-semibold text-gray-500 dark:text-gray-400">Manage employee access.</p>
</div>
</a>
<a class="group block bg-white dark:bg-card-dark p-6 rounded-3xl cartoon-border shadow-fun hover:shadow-fun-hover hover:translate-y-1 transition-all" href="#">
<div class="flex flex-col items-center text-center">
<div class="w-16 h-16 rounded-full bg-[#A7F3D0] cartoon-border text-[#047857] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform">
<span class="material-symbols-outlined text-3xl font-bold">qr_code_2</span>
</div>
<h4 class="text-xl font-black text-stamply-dark dark:text-white mb-2">Download QR</h4>
<p class="text-sm font-semibold text-gray-500 dark:text-gray-400">Print your shop's code.</p>
</div>
</a>
</div>
</section>
<section class="bg-white dark:bg-card-dark rounded-3xl cartoon-border shadow-fun overflow-hidden">
<div class="p-6 border-b-3 border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
<h3 class="text-xl font-black font-display text-stamply-dark dark:text-white flex items-center gap-2">
<span class="material-symbols-outlined text-secondary" style="font-variation-settings: 'FILL' 1;">history</span>
              Recent Activity
            </h3>
<a class="text-sm font-bold bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 px-4 py-2 rounded-xl text-stamply-dark dark:text-white hover:bg-gray-50 transition-colors" href="#">View All</a>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left">
<thead class="bg-white dark:bg-gray-800 border-b-2 border-gray-100 dark:border-gray-700">
<tr>
<th class="px-6 py-4 text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">Customer</th>
<th class="px-6 py-4 text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">Action</th>
<th class="px-6 py-4 text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">Time</th>
<th class="px-6 py-4 text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">Staff</th>
</tr>
</thead>
<tbody class="divide-y-2 divide-gray-100 dark:divide-gray-700">
<tr class="hover:bg-background-light dark:hover:bg-gray-800/50 transition-colors group">
<td class="px-6 py-4 whitespace-nowrap">
<div class="flex items-center">
<div class="h-10 w-10 rounded-full bg-pink-200 cartoon-border border-2 border-stamply-dark flex items-center justify-center text-stamply-dark text-xs font-black group-hover:scale-110 transition-transform">AS</div>
<div class="ml-3">
<p class="text-base font-bold text-gray-900 dark:text-white font-display">Alice Smith</p>
</div>
</div>
</td>
<td class="px-6 py-4 whitespace-nowrap">
<span class="px-3 py-1 inline-flex text-xs leading-5 font-black rounded-lg bg-green-100 text-green-800 border-2 border-green-200">
                                        +1 Stamp
                                    </span>
</td>
<td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-500 dark:text-gray-400">
                                    2 mins ago
                                </td>
<td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-500 dark:text-gray-400">
                                    Sarah
                                </td>
</tr>
<tr class="hover:bg-background-light dark:hover:bg-gray-800/50 transition-colors group">
<td class="px-6 py-4 whitespace-nowrap">
<div class="flex items-center">
<div class="h-10 w-10 rounded-full bg-blue-200 cartoon-border border-2 border-stamply-dark flex items-center justify-center text-stamply-dark text-xs font-black group-hover:scale-110 transition-transform">MJ</div>
<div class="ml-3">
<p class="text-base font-bold text-gray-900 dark:text-white font-display">Mike Jones</p>
</div>
</div>
</td>
<td class="px-6 py-4 whitespace-nowrap">
<span class="px-3 py-1 inline-flex text-xs leading-5 font-black rounded-lg bg-purple-100 text-purple-800 border-2 border-purple-200">
                                        Redeemed Reward
                                    </span>
</td>
<td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-500 dark:text-gray-400">
                                    15 mins ago
                                </td>
<td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-500 dark:text-gray-400">
                                    Tom
                                </td>
</tr>
<tr class="hover:bg-background-light dark:hover:bg-gray-800/50 transition-colors group">
<td class="px-6 py-4 whitespace-nowrap">
<div class="flex items-center">
<div class="h-10 w-10 rounded-full bg-orange-200 cartoon-border border-2 border-stamply-dark flex items-center justify-center text-stamply-dark text-xs font-black group-hover:scale-110 transition-transform">EK</div>
<div class="ml-3">
<p class="text-base font-bold text-gray-900 dark:text-white font-display">Elena Kim</p>
</div>
</div>
</td>
<td class="px-6 py-4 whitespace-nowrap">
<span class="px-3 py-1 inline-flex text-xs leading-5 font-black rounded-lg bg-green-100 text-green-800 border-2 border-green-200">
                                        +2 Stamps
                                    </span>
</td>
<td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-500 dark:text-gray-400">
                                    42 mins ago
                                </td>
<td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-500 dark:text-gray-400">
                                    Sarah
                                </td>
</tr>
</tbody>
</table>
</div>
</section>
<footer class="mt-12 text-center text-gray-400 text-sm font-bold pb-6">
                © 2023 Stamply Loyalty Inc.
            </footer>
</main>
</div>

</body></html>

<!-- Main Marketing Landing Page -->
<!DOCTYPE html>
<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Stamply - Fun Digital Punch Cards</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;500;600;700&amp;family=Nunito:wght@400;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#A3E635", // Lime green pop
                        "primary-dark": "#65A30D", 
                        "accent": "#FACC15", // Bright yellow
                        "secondary": "#67E8F9", // Cyan pop
                        "hot-pink": "#F472B6", // Fun pink accent
                        "background-light": "#FFFBEB", // Very light warm beige
                        "background-dark": "#1C1917",
                        "surface-light": "#ffffff",
                        "surface-dark": "#292524",
                        "text-main": "#1F2937",
                        "text-muted": "#4B5563",
                    },
                    fontFamily: {
                        "display": ["Fredoka", "cursive"], 
                        "body": ["Nunito", "sans-serif"], 
                    },
                    borderRadius: {
                        "xl": "1rem",
                        "2xl": "1.5rem",
                        "3xl": "2.5rem",
                        "blob": "40% 60% 70% 30% / 40% 50% 60% 50%", 
                    },
                    boxShadow: {
                        "cartoon": "5px 5px 0px 0px #000000", 
                        "cartoon-hover": "3px 3px 0px 0px #000000",
                        "cartoon-xl": "10px 10px 0px 0px #000000",
                        "card": "8px 8px 0px 0px #1F2937",
                    },
                    backgroundImage: {
                        'dots': "radial-gradient(#CBD5E1 1px, transparent 1px)",
                    },
                    animation: {
                        "float": "float 6s ease-in-out infinite",
                        "bounce-slow": "bounce 3s infinite",
                        "wiggle": "wiggle 1s ease-in-out infinite",
                    },
                    keyframes: {
                        float: {
                            "0%, 100%": { transform: "translateY(0)" },
                            "50%": { transform: "translateY(-20px)" },
                        },
                        wiggle: {
                            "0%, 100%": { transform: "rotate(-3deg)" },
                            "50%": { transform: "rotate(3deg)" },
                        }
                    }
                },
            },
        }
    </script>
<style>::-webkit-scrollbar {
        width: 16px;
    }
    ::-webkit-scrollbar-track {
        background: #FFFBEB;
        border-left: 2px solid #000;
    }
    ::-webkit-scrollbar-thumb {
        background: #A3E635;
        border: 2px solid #000;
        border-radius: 8px;
        box-shadow: inset -2px -2px 0px rgba(0,0,0,0.1);
    }
    ::-webkit-scrollbar-thumb:hover {
        background: #FACC15;
    }
    .bg-pattern-dots {
        background-image: radial-gradient(#000000 1.5px, transparent 1.5px);
        background-size: 24px 24px;
        opacity: 0.07;
    }
    .text-stroke {
        -webkit-text-stroke: 1.5px black; 
        color: white;
    }
    .text-stroke-sm {
        -webkit-text-stroke: 1px black;
        color: white; 
    }
</style>
</head>
<body class="bg-background-light dark:bg-background-dark text-text-main dark:text-white font-body antialiased overflow-x-hidden selection:bg-accent selection:text-black">
<div class="fixed inset-0 pointer-events-none z-0 bg-pattern-dots"></div>
<div class="relative flex flex-col min-h-screen w-full z-10">
<header class="sticky top-6 z-50 w-full px-4">
<div class="max-w-[1100px] mx-auto bg-surface-light dark:bg-surface-dark border-[3px] border-black rounded-full shadow-cartoon transition-transform hover:-translate-y-1 duration-300">
<div class="flex items-center justify-between h-20 px-8">
<div class="flex items-center gap-3 cursor-pointer group">
<div class="text-text-main size-12 flex items-center justify-center bg-primary rounded-full border-[3px] border-black group-hover:rotate-12 transition-transform duration-300 shadow-[2px_2px_0px_0px_#000]">
<span class="material-symbols-outlined text-3xl text-black">star</span>
</div>
<h2 class="text-text-main dark:text-white text-3xl font-display font-black tracking-tight transform group-hover:scale-105 transition-transform">STAMPLY</h2>
</div>
<div class="hidden md:flex flex-1 justify-end items-center gap-8">
<nav class="flex gap-8">
<a class="text-text-main dark:text-gray-300 hover:text-primary-dark font-display font-bold text-xl hover:underline decoration-wavy decoration-2 underline-offset-4 decoration-accent transition-all" href="#">Home</a>
<a class="text-text-main dark:text-gray-300 hover:text-primary-dark font-display font-bold text-xl hover:underline decoration-wavy decoration-2 underline-offset-4 decoration-accent transition-all" href="#features">Features</a>
<a class="text-text-main dark:text-gray-300 hover:text-primary-dark font-display font-bold text-xl hover:underline decoration-wavy decoration-2 underline-offset-4 decoration-accent transition-all" href="#pricing">Pricing</a>
</nav>
<div class="flex gap-4">
<button class="flex items-center justify-center rounded-full h-11 px-6 bg-secondary border-[3px] border-black text-black font-display font-bold transition-all hover:-translate-y-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-none">
                        Login
                    </button>
<button class="flex items-center justify-center rounded-full h-11 px-6 bg-accent hover:bg-yellow-300 text-black border-[3px] border-black font-display font-bold transition-all hover:-translate-y-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-none">
                        Sign Up
                    </button>
</div>
</div>
<div class="md:hidden flex items-center">
<button class="text-black bg-white p-2 border-[3px] border-black rounded-lg shadow-cartoon active:shadow-none active:translate-y-1 transition-all">
<span class="material-symbols-outlined font-black">menu</span>
</button>
</div>
</div>
</div>
</header>
<section class="relative w-full pt-16 pb-24 lg:pt-32">
<div class="absolute top-20 -left-10 w-48 h-48 bg-primary/40 rounded-full blur-3xl animate-float opacity-60"></div>
<div class="absolute top-40 right-0 w-64 h-64 bg-hot-pink/30 rounded-full blur-3xl animate-float opacity-60" style="animation-delay: 1.5s;"></div>
<div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative">
<div class="grid lg:grid-cols-2 gap-12 items-center">
<div class="flex flex-col gap-6 text-left z-10 order-2 lg:order-1">
<div class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border-[3px] border-black text-black font-display font-bold text-sm uppercase tracking-wide w-fit -rotate-3 shadow-[4px_4px_0px_0px_#000] hover:rotate-0 transition-transform cursor-default">
<span class="material-symbols-outlined text-lg text-accent font-black">bolt</span>
<span>New: Apple Wallet Support</span>
</div>
<h1 class="text-text-main dark:text-white text-6xl sm:text-7xl lg:text-8xl font-display font-black leading-[0.9] tracking-tight drop-shadow-sm">
                    Ditch the <span class="text-stroke text-transparent drop-shadow-sm">Paper.</span><br/>
<span class="relative inline-block mt-2 text-black z-10">
<span class="relative z-10">Keep Customers.</span>
<svg class="absolute -bottom-2 -left-2 w-[105%] h-[40%] text-primary -z-10" preserveAspectRatio="none" viewBox="0 0 100 100">
<path d="M0 50 Q 50 100 100 50 L 100 90 L 0 90 Z" fill="currentColor"></path>
</svg>
</span>
</h1>
<p class="text-text-main/90 dark:text-gray-300 text-2xl font-display font-medium leading-relaxed max-w-lg mt-4">
                    The zero-friction digital loyalty card. No app downloads. Just scan, stamp, and smile! <span class="inline-block animate-bounce">😄</span>
</p>
<div class="flex flex-col sm:flex-row gap-5 mt-8">
<button class="group flex items-center justify-center rounded-2xl h-16 px-8 bg-black text-white text-xl font-display font-bold transition-all hover:-translate-y-1 shadow-[6px_6px_0px_0px_#A3E635] hover:shadow-[8px_8px_0px_0px_#A3E635] active:translate-y-0 active:shadow-none border-[3px] border-black">
<span>Get Started Free</span>
<span class="material-symbols-outlined ml-2 group-hover:rotate-45 transition-transform">rocket_launch</span>
</button>
<button class="flex items-center justify-center rounded-2xl h-16 px-8 bg-white dark:bg-surface-dark border-[3px] border-black dark:border-white text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 text-xl font-display font-bold transition-all hover:-translate-y-1 shadow-[6px_6px_0px_0px_#000] active:translate-y-0 active:shadow-none">
<span class="material-symbols-outlined mr-2 text-3xl text-red-500 fill-current">play_circle</span> Watch Demo
                    </button>
</div>
<div class="flex items-center gap-4 mt-10">
<div class="flex -space-x-4">
<div class="w-12 h-12 rounded-full border-[3px] border-black overflow-hidden bg-cover bg-center shadow-sm" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAaP6ytb1r-p_qEpBUdf54ZrynQRZwJ0YL9VAgRweDPF4ChnGf0nW8mAdG_ZpdJZZtyuhEG4MwS9Cn9w6HUuHT9SPkNi2Tm3DlesiiHcDESUoKe3GahYvH4P0QRGqvAyw5PPsN5OWe9aKJ7UQjqIqd125m9jBKAePEaW-i5-a58rp3hpc6cP2cKJAOINpuDl3t44A-FQ_hbmoD8kHQY-dP1gPIxwJaUwXh3W_AYmvUdhHBXezZLx5-0ZK-kmkpZ1BcHivOmS5xV_srw')"></div>
<div class="w-12 h-12 rounded-full border-[3px] border-black overflow-hidden bg-cover bg-center shadow-sm" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAibElvGZaOY8okbd6u_DFFlZRuPFYlhnA4ukfiqeV757tdGWxaisasSrt1UDEVOYEuO7zRpyCainVnbv3n_qROv3GbVKcNxcHkyj2kRToXLREJKcNR8BZmJorUad7S0hg4TrQhTAs9SDnDWES8lFDZBUFZilAeb6sVm4kNTZtB2mLasEHKkVBio34jwDfrG08DZViHOdyiq9DfhJ02q950SL-Gsjb1e94wFRsQdiNRXpPc1Rykw-N-tdN1xya1_ofQ2lPn6I_gC6pr')"></div>
<div class="w-12 h-12 rounded-full border-[3px] border-black overflow-hidden bg-cover bg-center shadow-sm" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBRxK5rZliPdNXBmCQk3_9tWdJlusEhi7uMlcmG6m_PSJUZUf2sXbd0JtuV0Ci2Grvrcx-XO4fMnrOp3LD7eiTpu4J_RvDphbenVUaB-OZg1Mrt-6kKuY-djE9nk1qw-utJloMLWTSTgM0mfC1Y-Saor9vnxxhkZi1gfoOAMGZeTkPHqEnEmtYRSUDur-O88tDVDkdHB1e9tvqUw7M9KdKX5CXxdWcAq6bsMFLmVjA63WVPhttdnJClkpwQKQ43X7j5useLXUYAwdGm')"></div>
</div>
<div>
<div class="flex text-accent drop-shadow-md">
<span class="material-symbols-outlined fill-current" style="font-variation-settings: 'FILL' 1">star</span>
<span class="material-symbols-outlined fill-current" style="font-variation-settings: 'FILL' 1">star</span>
<span class="material-symbols-outlined fill-current" style="font-variation-settings: 'FILL' 1">star</span>
<span class="material-symbols-outlined fill-current" style="font-variation-settings: 'FILL' 1">star</span>
<span class="material-symbols-outlined fill-current" style="font-variation-settings: 'FILL' 1">star</span>
</div>
<p class="text-sm font-bold font-display">Trusted by 500+ Fun Merchants</p>
</div>
</div>
</div>
<div class="relative h-[600px] flex items-center justify-center order-1 lg:order-2 perspective-1000">
<div class="relative w-full max-w-md mx-auto group">
<div class="absolute top-10 -right-10 w-full h-full bg-accent rounded-[3rem] border-[4px] border-black rotate-6 group-hover:rotate-3 transition-transform duration-500"></div>
<div class="absolute -bottom-4 -left-4 w-24 h-24 bg-secondary rounded-full border-[3px] border-black z-20 flex items-center justify-center animate-bounce-slow shadow-cartoon">
<span class="text-4xl">🚀</span>
</div>
<div class="relative rounded-[2.5rem] overflow-hidden border-[4px] border-black bg-white -rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-xl h-[540px]">
<div class="h-full w-full bg-cover bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuC6Y7vRBwIPCyibhViiAXz4MDYoWUejW8TzH5uAlfQBVPXvmzzyseO4ckpRvNDNX0Kx0De56ZU4egdU6HxfZecFedEXgpoVIV017GnJwqkU5jZHEC-IYxXKYtI3pGO7xVFodwwu3qVdQcI-3d7ULXZaJcAGWHtb1JhQ9u0JTyfrLd3ABEsaFP3smW5IqGSoZdjpVRQWk5Yt6b1HWsbOpX01ibQ3W9H48bWdrrTh8EXW_VqRmW3Ya7UI19LOdnFpeiLUR4xzGp5gq2Pv');">
<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
<div class="absolute bottom-10 left-1/2 -translate-x-1/2 w-[85%]">
<div class="bg-surface-light/95 backdrop-blur-md rounded-2xl p-5 border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
<div class="flex items-center gap-4 mb-4">
<div class="size-14 bg-primary rounded-xl border-[3px] border-black flex items-center justify-center text-black shadow-[2px_2px_0px_0px_#000]">
<span class="material-symbols-outlined text-3xl">loyalty</span>
</div>
<div>
<p class="font-display font-black text-xl text-black">Stamp Added!</p>
<p class="text-xs font-bold text-gray-500 uppercase tracking-wider">You rock! 🎸</p>
</div>
</div>
<div class="w-full bg-gray-200 h-6 rounded-full border-[3px] border-black overflow-hidden relative">
<div class="absolute inset-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')]"></div>
<div class="h-full w-[60%] bg-primary border-r-[3px] border-black relative"></div>
</div>
<div class="flex justify-between mt-2 px-1 font-display font-bold text-sm">
<span>0</span>
<span>4/10</span>
<span>10</span>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<div class="w-full bg-white border-y-[4px] border-black py-16 relative overflow-hidden -skew-y-2 mb-24 shadow-sm">
<div class="absolute inset-0 bg-secondary/10 opacity-40" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 20px 20px;"></div>
<div class="max-w-[1200px] mx-auto px-4 text-center transform skew-y-2 relative z-10">
<p class="text-base font-black text-gray-400 mb-10 uppercase tracking-[0.2em] bg-white inline-block px-4 py-1 border-2 border-gray-200 rounded-full">Powering loyalty for cool brands</p>
<div class="flex flex-wrap justify-center gap-8 md:gap-16 opacity-80">
<div class="group flex items-center gap-3 font-display font-black text-3xl text-gray-300 hover:text-black transition-colors duration-300 cursor-default select-none">
<span class="material-symbols-outlined text-4xl group-hover:animate-spin">local_cafe</span> BREWCO
            </div>
<div class="group flex items-center gap-3 font-display font-black text-3xl text-gray-300 hover:text-black transition-colors duration-300 cursor-default select-none">
<span class="material-symbols-outlined text-4xl group-hover:scale-125 transition-transform">restaurant</span> BISTRO
            </div>
<div class="group flex items-center gap-3 font-display font-black text-3xl text-gray-300 hover:text-black transition-colors duration-300 cursor-default select-none">
<span class="material-symbols-outlined text-4xl group-hover:-rotate-12 transition-transform">content_cut</span> STYLE
            </div>
<div class="group flex items-center gap-3 font-display font-black text-3xl text-gray-300 hover:text-black transition-colors duration-300 cursor-default select-none">
<span class="material-symbols-outlined text-4xl group-hover:translate-x-1 transition-transform">fitness_center</span> POWERGYM
            </div>
</div>
</div>
</div>
<section class="py-20" id="features">
<div class="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
<div class="text-center max-w-3xl mx-auto mb-20">
<h2 class="inline-block text-black font-black tracking-widest uppercase text-sm mb-4 bg-accent px-4 py-2 rounded-lg border-[3px] border-black shadow-[4px_4px_0px_0px_#000] rotate-2">Why Stamply?</h2>
<h3 class="text-5xl md:text-6xl font-display font-black text-text-main dark:text-white mb-6 mt-6 leading-tight">
                Merchants <br/><span class="text-hot-pink inline-block transform hover:scale-110 transition-transform cursor-pointer">Love Us ❤️</span>
</h3>
<p class="text-xl text-text-main/70 dark:text-gray-400 font-medium">
                We make loyalty simple, friction-free, and purely digital so you can focus on your business, not IT.
            </p>
</div>
<div class="grid md:grid-cols-3 gap-10">
<div class="group bg-white dark:bg-surface-dark p-8 rounded-[2.5rem] border-[4px] border-black hover:border-black transition-all duration-300 shadow-cartoon hover:shadow-[10px_10px_0px_0px_#000] hover:-translate-y-2 relative overflow-hidden">
<div class="absolute -right-10 -top-10 w-32 h-32 bg-secondary rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
<div class="relative size-20 bg-white border-[3px] border-black rounded-2xl flex items-center justify-center text-black mb-8 shadow-[5px_5px_0px_0px_#67E8F9] group-hover:rotate-6 transition-transform duration-300">
<span class="material-symbols-outlined text-5xl">bolt</span>
</div>
<h4 class="text-3xl font-display font-black text-text-main dark:text-white mb-4">Zero Friction</h4>
<p class="text-text-main/80 dark:text-gray-400 leading-relaxed font-bold text-lg">
                    No app download required. Your customers just scan a QR code with their camera and go. It's faster than a cheetah! 🐆
                </p>
</div>
<div class="group bg-white dark:bg-surface-dark p-8 rounded-[2.5rem] border-[4px] border-black hover:border-black transition-all duration-300 shadow-cartoon hover:shadow-[10px_10px_0px_0px_#000] hover:-translate-y-2 relative overflow-hidden">
<div class="absolute -right-10 -top-10 w-32 h-32 bg-primary rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
<div class="relative size-20 bg-white border-[3px] border-black rounded-2xl flex items-center justify-center text-black mb-8 shadow-[5px_5px_0px_0px_#A3E635] group-hover:-rotate-6 transition-transform duration-300">
<span class="material-symbols-outlined text-5xl">timer</span>
</div>
<h4 class="text-3xl font-display font-black text-text-main dark:text-white mb-4">Instant Setup</h4>
<p class="text-text-main/80 dark:text-gray-400 leading-relaxed font-bold text-lg">
                    Create your digital punch card in under 2 minutes. Pick colors, upload logo, print QR. Easy peasy lemon squeezy. 🍋
                </p>
</div>
<div class="group bg-white dark:bg-surface-dark p-8 rounded-[2.5rem] border-[4px] border-black hover:border-black transition-all duration-300 shadow-cartoon hover:shadow-[10px_10px_0px_0px_#000] hover:-translate-y-2 relative overflow-hidden">
<div class="absolute -right-10 -top-10 w-32 h-32 bg-accent rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
<div class="relative size-20 bg-white border-[3px] border-black rounded-2xl flex items-center justify-center text-black mb-8 shadow-[5px_5px_0px_0px_#FACC15] group-hover:scale-110 transition-transform duration-300">
<span class="material-symbols-outlined text-5xl">bar_chart</span>
</div>
<h4 class="text-3xl font-display font-black text-text-main dark:text-white mb-4">Smart Analytics</h4>
<p class="text-text-main/80 dark:text-gray-400 leading-relaxed font-bold text-lg">
                    Track visits, rewards, and retention from one dashboard. Know who your besties really are. 👯‍♀️
                </p>
</div>
</div>
</div>
</section>
<section class="py-24 relative overflow-hidden" id="pricing">
<div class="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
<svg class="relative block w-[calc(100%+1.3px)] h-[60px] fill-background-light dark:fill-background-dark" data-name="Layer 1" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
<path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
</svg>
</div>
<div class="absolute inset-0 bg-secondary/10 -z-10"></div>
<div class="absolute top-1/2 left-10 w-64 h-64 bg-accent rounded-full filter blur-3xl opacity-30"></div>
<div class="absolute bottom-10 right-10 w-80 h-80 bg-primary rounded-full filter blur-3xl opacity-30"></div>
<div class="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative pt-12">
<div class="text-center mb-16">
<h2 class="text-5xl md:text-6xl font-display font-black text-text-main dark:text-white mb-4">Simple Pricing <span class="inline-block animate-wiggle">🏷️</span></h2>
<p class="text-2xl font-display font-bold text-text-main/70 dark:text-gray-400">No hidden fees. No spooky contracts. 👻</p>
</div>
<div class="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
<div class="relative flex flex-col p-8 bg-white dark:bg-background-dark rounded-[3rem] border-[4px] border-black shadow-cartoon transition-transform hover:-translate-y-2 duration-300">
<div class="mb-6 flex items-center justify-between">
<h3 class="text-3xl font-display font-black text-text-main dark:text-white">Starter</h3>
<span class="bg-gray-100 border-[2px] border-black text-black text-xs font-bold px-4 py-2 rounded-full uppercase shadow-[2px_2px_0px_0px_#000]">Free Forever</span>
</div>
<div class="flex items-baseline gap-1 mb-6">
<span class="text-6xl font-black text-text-main font-display dark:text-white">$0</span>
<span class="text-gray-500 font-bold text-xl">/mo</span>
</div>
<p class="text-lg font-bold text-text-main/70 dark:text-gray-400 mb-8 min-h-[3.5rem]">Perfect for small coffee carts and popup shops just getting started.</p>
<button class="w-full py-4 rounded-2xl bg-white dark:bg-surface-dark border-[3px] border-black text-text-main dark:text-white font-black text-xl mb-8 hover:bg-gray-50 dark:hover:bg-white/5 transition-all shadow-[4px_4px_0px_0px_#e5e7eb] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#e5e7eb] active:translate-y-[4px] active:shadow-none">
                    Start for Free
                </button>
<div class="flex flex-col gap-5">
<div class="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
<span class="material-symbols-outlined text-black bg-secondary rounded-lg p-1 text-base border-2 border-black shadow-[2px_2px_0px_0px_#000]">check</span>
                        Up to 50 customers
                    </div>
<div class="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
<span class="material-symbols-outlined text-black bg-secondary rounded-lg p-1 text-base border-2 border-black shadow-[2px_2px_0px_0px_#000]">check</span>
                        Basic card customization
                    </div>
<div class="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
<span class="material-symbols-outlined text-black bg-secondary rounded-lg p-1 text-base border-2 border-black shadow-[2px_2px_0px_0px_#000]">check</span>
                        Standard analytics
                    </div>
</div>
</div>
<div class="relative flex flex-col p-8 bg-white dark:bg-surface-dark rounded-[3rem] border-[5px] border-black shadow-[15px_15px_0px_0px_#A3E635] scale-105 z-10 transform transition-transform hover:scale-[1.07] duration-300">
<div class="absolute -top-6 left-1/2 -translate-x-1/2 bg-accent border-[3px] border-black text-black px-8 py-2 rounded-full text-sm font-black uppercase shadow-[4px_4px_0px_0px_#000] rotate-2 flex items-center gap-2">
<span class="material-symbols-outlined text-lg">local_fire_department</span> Most Popular
                </div>
<div class="mb-6 flex items-center justify-between mt-4">
<h3 class="text-3xl font-display font-black text-text-main dark:text-white">Growth</h3>
</div>
<div class="flex items-baseline gap-1 mb-6">
<span class="text-6xl font-black text-text-main font-display dark:text-white">$29</span>
<span class="text-gray-500 font-bold text-xl">/mo</span>
</div>
<p class="text-lg font-bold text-text-main/70 dark:text-gray-400 mb-8 min-h-[3.5rem]">For growing businesses that need detailed insights and unlimited reach.</p>
<button class="w-full py-4 rounded-2xl bg-black text-white font-black text-xl mb-8 hover:bg-gray-800 transition-all shadow-[6px_6px_0px_0px_#A3E635] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_0px_#A3E635] active:translate-y-[4px] active:shadow-none border-2 border-black">
                    Start Growth Trial
                </button>
<div class="flex flex-col gap-5">
<div class="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
<span class="material-symbols-outlined text-black bg-primary rounded-lg p-1 text-base border-2 border-black shadow-[2px_2px_0px_0px_#000]">check</span>
<strong>Unlimited</strong> customers
                    </div>
<div class="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
<span class="material-symbols-outlined text-black bg-primary rounded-lg p-1 text-base border-2 border-black shadow-[2px_2px_0px_0px_#000]">check</span>
                        Advanced branding &amp; Colors
                    </div>
<div class="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
<span class="material-symbols-outlined text-black bg-primary rounded-lg p-1 text-base border-2 border-black shadow-[2px_2px_0px_0px_#000]">check</span>
                        Priority email support
                    </div>
<div class="flex items-center gap-4 text-lg font-bold text-text-main dark:text-gray-300">
<span class="material-symbols-outlined text-black bg-primary rounded-lg p-1 text-base border-2 border-black shadow-[2px_2px_0px_0px_#000]">check</span>
                        Export customer data (CSV)
                    </div>
</div>
</div>
</div>
</div>
</section>
<section class="py-24 bg-background-light dark:bg-background-dark relative overflow-hidden">
<div class="absolute top-10 left-10 text-8xl opacity-30 rotate-12 animate-wiggle">🥤</div>
<div class="absolute bottom-20 right-20 text-8xl opacity-30 -rotate-12 animate-wiggle" style="animation-delay: 0.5s;">🍔</div>
<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-full blur-3xl pointer-events-none"></div>
<div class="max-w-4xl mx-auto px-4 text-center relative z-10">
<div class="inline-block mb-6">
<span class="material-symbols-outlined text-6xl text-black bg-white p-4 rounded-full border-[4px] border-black shadow-cartoon">delete_forever</span>
</div>
<h2 class="text-5xl md:text-7xl font-display font-black text-text-main dark:text-white mb-8 leading-tight">Ready to ditch <br/>the paper cards? 🗑️</h2>
<p class="text-2xl font-bold text-text-main/80 dark:text-gray-400 mb-12 max-w-2xl mx-auto">Join thousands of happy merchants growing their business with Stamply's zero-friction digital loyalty solution.</p>
<div class="flex flex-col sm:flex-row gap-6 justify-center">
<button class="flex items-center justify-center rounded-2xl h-20 px-12 bg-primary hover:bg-primary-dark border-[4px] border-black text-black text-2xl font-black transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-2">
                Get Started Now!
            </button>
</div>
</div>
</section>
<footer class="bg-surface-light dark:bg-surface-dark border-t-[4px] border-black pt-20 pb-10 relative">
<div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border-[3px] border-black px-6 py-3 rounded-full shadow-[4px_4px_0px_0px_#000] rotate-2 hover:rotate-0 transition-transform cursor-pointer">
<span class="font-display font-black text-lg flex items-center gap-2">Made with 💚 by Stamply</span>
</div>
<div class="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
<div class="col-span-2 md:col-span-1">
<div class="flex items-center gap-2 mb-6">
<div class="size-10 bg-black rounded-xl flex items-center justify-center -rotate-6 shadow-[3px_3px_0px_0px_#A3E635]">
<span class="material-symbols-outlined text-white text-2xl">star</span>
</div>
<span class="text-3xl font-display font-black text-text-main dark:text-white tracking-tight">STAMPLY</span>
</div>
<p class="text-base font-bold text-text-main/70 dark:text-gray-400 pr-4 leading-relaxed">Making customer loyalty simple, digital, and fun as heck!</p>
</div>
<div>
<h4 class="font-black font-display text-xl text-text-main dark:text-white mb-6 uppercase tracking-wider">Product</h4>
<ul class="flex flex-col gap-4 text-base font-bold text-text-main/70 dark:text-gray-400">
<li><a class="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Features</a></li>
<li><a class="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Pricing</a></li>
<li><a class="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Integrations</a></li>
<li><a class="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Changelog</a></li>
</ul>
</div>
<div>
<h4 class="font-black font-display text-xl text-text-main dark:text-white mb-6 uppercase tracking-wider">Company</h4>
<ul class="flex flex-col gap-4 text-base font-bold text-text-main/70 dark:text-gray-400">
<li><a class="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">About</a></li>
<li><a class="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Blog</a></li>
<li><a class="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Careers</a></li>
<li><a class="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Contact</a></li>
</ul>
</div>
<div>
<h4 class="font-black font-display text-xl text-text-main dark:text-white mb-6 uppercase tracking-wider">Legal</h4>
<ul class="flex flex-col gap-4 text-base font-bold text-text-main/70 dark:text-gray-400">
<li><a class="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Privacy Policy</a></li>
<li><a class="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Terms of Service</a></li>
<li><a class="hover:text-black hover:translate-x-1 inline-block transition-transform" href="#">Cookie Policy</a></li>
</ul>
</div>
</div>
<div class="flex flex-col md:flex-row justify-between items-center pt-8 border-t-2 border-gray-200 dark:border-white/10">
<p class="text-sm font-bold text-gray-500">© 2023 Stamply Inc. All rights reserved.</p>
<div class="flex gap-4 mt-6 md:mt-0">
<a class="size-12 flex items-center justify-center rounded-full bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300 shadow-[3px_3px_0px_0px_#000] hover:translate-y-1 hover:shadow-none" href="#"><span class="material-symbols-outlined text-xl">thumb_up</span></a>
<a class="size-12 flex items-center justify-center rounded-full bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300 shadow-[3px_3px_0px_0px_#000] hover:translate-y-1 hover:shadow-none" href="#"><span class="material-symbols-outlined text-xl">chat_bubble</span></a>
</div>
</div>
</div>
</footer>
</div>

</body></html>

<!-- Reward Configuration -->
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Stamply - Reward Configuration</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;500;600;700&amp;family=Nunito:wght@400;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,typography"></script>
<script>
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        primary: "#374151", // Dark Grey from logo (used as primary interactive/text)
                        "brand-green": "#C4F772", // The bright lime green background
                        "brand-green-dark": "#A3D955", // Slightly darker green for gradients
                        "brand-blue": "#C4C9FF", // Light blue from star interior
                        "brand-blue-dark": "#7C83FD", // Darker blue for active states
                        "background-light": "#F3F4F6", // Neutral light
                        "background-dark": "#1F2937", // Neutral dark
                        "surface-light": "#FFFFFF",
                        "surface-dark": "#111827",
                    },
                    fontFamily: {
                        display: ["'Fredoka'", "sans-serif"], // Bubbly font similar to logo
                        body: ["'Nunito'", "sans-serif"], // Readable body font
                    },
                    borderRadius: {
                        DEFAULT: "1rem",
                        'xl': "1.5rem",
                        '2xl': "2rem",
                        '3xl': "2.5rem",
                        '4xl': "3rem",
                    },
                    boxShadow: {
                        'neobrutal': '6px 6px 0px 0px rgba(55, 65, 81, 1)',
                        'neobrutal-sm': '3px 3px 0px 0px rgba(55, 65, 81, 1)',
                        'neobrutal-lg': '8px 8px 0px 0px rgba(55, 65, 81, 1)',
                    }
                },
            },
        };
    </script>
<style>
        .stamp-card {
            background-image: radial-gradient(#374151 15%, transparent 16%), radial-gradient(#374151 15%, transparent 16%);
            background-size: 20px 20px;
            background-position: 0 0, 10px 10px;
        }::-webkit-scrollbar {
            width: 12px;
        }
        ::-webkit-scrollbar-track {
            background: #C4F772;
        }
        ::-webkit-scrollbar-thumb {
            background: #374151;
            border-radius: 6px;
            border: 2px solid #C4F772;
        }
        .text-shadow-sm {
            text-shadow: 2px 2px 0px rgba(55, 65, 81, 0.2);
        }
    </style>
</head>
<body class="bg-brand-green dark:bg-gray-900 min-h-screen font-body text-primary dark:text-gray-100 flex flex-col transition-colors duration-300 overflow-x-hidden">
<nav class="w-full bg-surface-light dark:bg-surface-dark border-b-4 border-primary px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-neobrutal-sm">
<div class="flex items-center gap-3">
<div class="relative w-12 h-12 flex items-center justify-center bg-primary rounded-full text-brand-blue border-4 border-brand-green shadow-sm transform hover:rotate-12 transition-transform cursor-pointer">
<span class="material-icons-round text-3xl">star</span>
</div>
<span class="font-display font-bold text-4xl tracking-wide text-primary dark:text-white drop-shadow-sm">STAMPLY</span>
</div>
<div class="flex items-center gap-6">
<button class="hidden md:flex items-center gap-2 font-display font-bold text-lg hover:text-primary/70 hover:-translate-y-0.5 transition-all">
<span class="material-icons-round">dashboard</span> Dashboard
            </button>
<button class="hidden md:flex items-center gap-2 font-display font-bold text-lg hover:text-primary/70 hover:-translate-y-0.5 transition-all">
<span class="material-icons-round">people</span> Customers
            </button>
<div class="w-12 h-12 rounded-full bg-brand-blue border-4 border-primary overflow-hidden shadow-neobrutal-sm hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer">
<img alt="Merchant Profile" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCut4QuAnPNPDHMU21GxPpBF-vvobuKbYT5K3W3iqRSZAOiExhcQf1Ygh-5ZF9iUHN9CvXKJqoeuvCPfAousEH1LfvE8LSGg-y1HQHC8aOSqu5NOYUeBhFEW-6uellvJ5NRfE9iDiMKkRkMEWoTV-pNNfW-CtmE6Kl7As9jwdSXNG9r6ZYfZrCCP3PFWb9Xgri_b_hkgQ-xaIGy7F-MTBOUV3FofsviahvxuLNC3fb4TsHWRV5weAVTQnUwcynGAf9vaubh3U9ASUB-"/>
</div>
</div>
</nav>
<main class="flex-grow container mx-auto px-4 py-8 md:py-12 max-w-6xl">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
<div class="lg:col-span-7 space-y-8">
<header class="mb-6 pl-2">
<h1 class="font-display font-black text-5xl md:text-6xl text-primary dark:text-white mb-2 tracking-tight">Configure Rewards</h1>
<p class="text-xl text-primary/80 dark:text-gray-300 font-bold font-display">Set the rules for your digital loyalty program.</p>
</header>
<div class="bg-surface-light dark:bg-surface-dark p-8 md:p-10 rounded-[2.5rem] shadow-neobrutal border-4 border-primary relative overflow-hidden">
<div class="absolute top-0 right-0 w-32 h-32 bg-brand-green/20 rounded-full -mr-10 -mt-10 blur-xl pointer-events-none"></div>
<div class="absolute bottom-0 left-0 w-24 h-24 bg-brand-blue/30 rounded-full -ml-8 -mb-8 blur-lg pointer-events-none"></div>
<form class="space-y-10 relative z-10" onsubmit="event.preventDefault();">
<div>
<label class="block font-display font-black text-2xl mb-4 text-primary dark:text-white flex items-center gap-3">
<div class="w-10 h-10 bg-brand-blue rounded-full border-2 border-primary flex items-center justify-center text-primary shadow-neobrutal-sm">
<span class="material-icons-round text-xl">verified</span>
</div>
                                Stamps Required
                            </label>
<p class="text-base text-gray-600 dark:text-gray-400 mb-6 font-medium">How many stamps to earn a reward?</p>
<div class="flex items-center gap-6">
<button class="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 border-4 border-transparent hover:border-primary hover:bg-brand-blue flex items-center justify-center transition-all text-primary dark:text-white shadow-sm hover:shadow-neobrutal-sm active:translate-y-1 active:shadow-none" type="button">
<span class="material-icons-round text-3xl font-bold">remove</span>
</button>
<div class="relative">
<input class="w-28 h-20 text-center text-4xl font-display font-black border-4 border-primary rounded-3xl focus:ring-0 focus:border-primary focus:shadow-neobrutal bg-white dark:bg-gray-800 dark:text-white" type="number" value="9"/>
<div class="absolute -top-3 -right-3 w-8 h-8 bg-brand-green border-2 border-primary rounded-full flex items-center justify-center transform rotate-12 shadow-sm">
<span class="material-icons-round text-sm font-bold">star</span>
</div>
</div>
<button class="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 border-4 border-transparent hover:border-primary hover:bg-brand-green flex items-center justify-center transition-all text-primary dark:text-white shadow-sm hover:shadow-neobrutal-sm active:translate-y-1 active:shadow-none" type="button">
<span class="material-icons-round text-3xl font-bold">add</span>
</button>
</div>
</div>
<div class="h-1 bg-gray-200 dark:bg-gray-700 border-dashed border-t-4 border-gray-300 dark:border-gray-600 w-full rounded-full"></div>
<div>
<label class="block font-display font-black text-2xl mb-4 text-primary dark:text-white flex items-center gap-3">
<div class="w-10 h-10 bg-brand-green-dark rounded-full border-2 border-primary flex items-center justify-center text-primary shadow-neobrutal-sm">
<span class="material-icons-round text-xl">card_giftcard</span>
</div>
                                Reward Description
                            </label>
<div class="relative group">
<input class="w-full pl-6 pr-14 py-5 text-xl font-bold font-display border-4 border-primary rounded-3xl focus:ring-0 focus:shadow-neobrutal transition-all bg-white dark:bg-gray-800 dark:text-white placeholder-gray-400" placeholder="e.g. 1 Free Coffee" type="text" value="1 Free Coffee"/>
<span class="absolute right-5 top-1/2 transform -translate-y-1/2 text-primary pointer-events-none group-hover:scale-110 transition-transform">
<span class="material-icons-round text-2xl">edit</span>
</span>
</div>
<p class="text-sm text-gray-500 dark:text-gray-400 mt-3 font-bold pl-2">Keep it short! (max 25 chars)</p>
</div>
<div class="bg-gray-100 dark:bg-gray-800/50 p-6 rounded-3xl border-4 border-transparent hover:border-brand-blue/30 transition-colors">
<label class="flex items-center justify-between cursor-pointer group">
<div class="flex flex-col">
<span class="font-display font-bold text-lg text-primary dark:text-white group-hover:text-brand-blue-dark transition-colors">Partial Redemption</span>
<span class="text-sm text-gray-500 font-medium">Use stamps before filling card?</span>
</div>
<div class="relative inline-block w-16 h-9 align-middle select-none transition duration-200 ease-in">
<input class="toggle-checkbox absolute block w-9 h-9 rounded-full bg-white border-4 border-primary appearance-none cursor-pointer peer checked:right-0 checked:border-primary transition-all duration-300" name="toggle" type="checkbox"/>
<label class="toggle-label block overflow-hidden h-9 rounded-full bg-gray-300 border-2 border-gray-300 cursor-pointer peer-checked:bg-brand-blue-dark peer-checked:border-brand-blue-dark transition-all duration-300"></label>
</div>
</label>
</div>
<div class="flex flex-col sm:flex-row gap-5 pt-4">
<button class="flex-1 bg-primary text-white font-display font-black text-xl py-5 px-8 rounded-2xl border-b-8 border-gray-900 active:border-b-0 active:translate-y-2 hover:bg-gray-700 transition-all flex items-center justify-center gap-3 group" type="submit">
<span class="material-icons-round group-hover:rotate-12 transition-transform">save</span>
                                Save Rules
                            </button>
<button class="flex-1 bg-white dark:bg-gray-800 text-primary dark:text-white border-4 border-primary font-display font-black text-xl py-5 px-8 rounded-2xl shadow-[4px_4px_0px_0px_rgba(55,65,81,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:bg-gray-50 transition-all flex items-center justify-center gap-3" type="button">
                                Cancel
                            </button>
</div>
</form>
</div>
</div>
<div class="lg:col-span-5 flex flex-col items-center justify-start lg:pt-10 sticky top-24">
<div class="relative w-full max-w-[340px] perspective-1000">
<div class="bg-white p-3 rounded-[3rem] shadow-2xl border-4 border-primary rotate-2 lg:rotate-3 transition-transform hover:rotate-1 duration-500 relative z-10">
<div class="bg-brand-green h-full rounded-[2.5rem] overflow-hidden relative aspect-[9/19] border-2 border-primary">
<div class="p-5 flex justify-between items-center bg-brand-green/80 backdrop-blur-sm sticky top-0 z-20">
<span class="material-icons-round text-primary text-2xl cursor-pointer hover:scale-110 transition-transform">menu</span>
<span class="font-display font-black text-xl text-primary">My Wallet</span>
<span class="material-icons-round text-primary text-2xl cursor-pointer hover:scale-110 transition-transform">notifications</span>
</div>
<div class="px-4 pb-4 h-full flex flex-col">
<div class="bg-primary rounded-[2rem] p-5 text-white shadow-[0px_8px_0px_0px_rgba(0,0,0,0.2)] relative overflow-hidden flex-shrink-0">
<div class="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16"></div>
<div class="flex justify-between items-start mb-6 z-10 relative">
<div>
<h3 class="font-display font-black text-2xl text-brand-blue tracking-wide">Bean &amp; Brew</h3>
<p class="text-sm font-bold text-white/80 mt-1">Buy 9 Get 1 Free</p>
</div>
<div class="bg-brand-blue text-primary font-black font-display px-3 py-1 rounded-full text-xs border-2 border-primary shadow-sm transform -rotate-3">
                                            ACTIVE
                                        </div>
</div>
<div class="grid grid-cols-3 gap-3 mb-6 z-10 relative">
<div class="aspect-square bg-brand-green rounded-full flex items-center justify-center border-4 border-primary shadow-inner transform rotate-2">
<span class="material-icons-round text-primary text-3xl">star</span>
</div>
<div class="aspect-square bg-brand-green rounded-full flex items-center justify-center border-4 border-primary shadow-inner transform -rotate-3">
<span class="material-icons-round text-primary text-3xl">star</span>
</div>
<div class="aspect-square bg-brand-green rounded-full flex items-center justify-center border-4 border-primary shadow-inner transform rotate-6">
<span class="material-icons-round text-primary text-3xl">star</span>
</div>
<div class="aspect-square bg-brand-green rounded-full flex items-center justify-center border-4 border-primary shadow-inner transform -rotate-2">
<span class="material-icons-round text-primary text-3xl">star</span>
</div>
<div class="aspect-square bg-white/10 rounded-full flex items-center justify-center border-2 border-dashed border-white/40 group hover:bg-white/20 transition-colors cursor-pointer">
<span class="font-display font-black text-xl text-white/40 group-hover:text-white/80">5</span>
</div>
<div class="aspect-square bg-white/10 rounded-full flex items-center justify-center border-2 border-dashed border-white/40">
<span class="font-display font-black text-xl text-white/40">6</span>
</div>
<div class="aspect-square bg-white/10 rounded-full flex items-center justify-center border-2 border-dashed border-white/40">
<span class="font-display font-black text-xl text-white/40">7</span>
</div>
<div class="aspect-square bg-white/10 rounded-full flex items-center justify-center border-2 border-dashed border-white/40">
<span class="font-display font-black text-xl text-white/40">8</span>
</div>
<div class="aspect-square bg-brand-blue rounded-full flex items-center justify-center border-4 border-white relative overflow-hidden group hover:scale-105 transition-transform">
<span class="material-icons-round text-primary text-3xl animate-bounce">card_giftcard</span>
</div>
</div>
<div class="mt-2 text-center z-10">
<p class="text-xs font-bold text-white/70 uppercase tracking-widest">4 more to go!</p>
</div>
</div>
</div>
<div class="absolute bottom-0 left-0 w-full bg-surface-light p-5 pb-8 rounded-t-[2.5rem] border-t-2 border-primary shadow-lg">
<div class="w-16 h-2 bg-gray-300 rounded-full mx-auto mb-6"></div>
<button class="w-full bg-primary text-white py-4 rounded-2xl font-black font-display text-lg shadow-[0px_6px_0px_0px_#1F2937] active:shadow-none active:translate-y-1.5 transition-all border-2 border-primary">
                                        Scan Code
                                    </button>
</div>
</div>
</div>
<div class="absolute -bottom-6 -right-6 w-full h-full bg-primary/10 rounded-[3rem] blur-xl -z-10 rotate-3"></div>
</div>
<div class="mt-8 flex items-center gap-2 bg-brand-green-dark/30 px-5 py-2 rounded-full border-2 border-brand-green-dark/50">
<span class="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
<p class="font-bold text-primary dark:text-white font-display text-sm tracking-wide uppercase">
                    Live Preview
                </p>
</div>
</div>
</div>
</main>
<footer class="mt-auto py-8 text-center text-primary dark:text-white opacity-60">
<p class="font-display font-bold">© 2023 Stamply App. Making loyalty fun.</p>
</footer>
</body></html>

<!-- Admin Dashboard -->
<!DOCTYPE html>
<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>STAMPLY - Admin Dashboard</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300..700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2bee6c",
                        "primary-dark": "#24c95b",
                        "accent-blue": "#c4ccf6","background-light": "#f0f9ff","background-dark": "#102216",
                        "sidebar-bg": "#111827", 
                        "dark-outline": "#1e293b",
                    },
                    fontFamily: {
                        "display": ["Fredoka", "sans-serif"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.5rem",
                        "lg": "0.75rem",
                        "xl": "1rem",
                        "2xl": "1.5rem",
                        "3xl": "2rem",
                        "full": "9999px"
                    },
                    boxShadow: {
                        'cartoon': '4px 4px 0px 0px #1e293b',
                        'cartoon-sm': '2px 2px 0px 0px #1e293b',
                        'cartoon-hover': '6px 6px 0px 0px #1e293b',
                    }
                },
            },
        }
    </script>
<style>::-webkit-scrollbar {
            width: 10px;
            height: 10px;
        }
        ::-webkit-scrollbar-track {
            background: transparent; 
        }
        ::-webkit-scrollbar-thumb {
            background: #94a3b8; 
            border-radius: 5px;
            border: 2px solid #f0f9ff;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #64748b; 
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 600, 'GRAD' 0, 'opsz' 24;
        }
        .material-symbols-outlined.fill {
            font-variation-settings: 'FILL' 1, 'wght' 600, 'GRAD' 0, 'opsz' 24;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-800 antialiased overflow-hidden">
<div class="flex h-screen w-full overflow-hidden">
<aside class="flex w-72 flex-col bg-sidebar-bg text-white border-r-2 border-dark-outline flex-shrink-0 transition-all duration-300 relative z-20">
<div class="flex items-center gap-3 px-6 py-8">
<div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-dark-outline border-2 border-dark-outline shadow-cartoon-sm transform rotate-3">
<span class="material-symbols-outlined text-3xl font-black">verified</span>
</div>
<div class="flex flex-col">
<h1 class="text-3xl font-bold tracking-tight text-white drop-shadow-md">STAMPLY</h1>
<p class="text-xs text-accent-blue font-bold tracking-wide uppercase">Admin Console</p>
</div>
</div>
<nav class="flex flex-1 flex-col gap-3 px-4">
<a class="flex items-center gap-3 rounded-xl bg-primary border-2 border-dark-outline shadow-cartoon px-4 py-3 text-dark-outline transition-all hover:translate-x-1 hover:shadow-cartoon-hover" href="#">
<span class="material-symbols-outlined fill">dashboard</span>
<span class="text-base font-bold">Dashboard</span>
</a>
<a class="group flex items-center gap-3 rounded-xl border-2 border-transparent px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-700 transition-all" href="#">
<span class="material-symbols-outlined group-hover:text-primary transition-colors">storefront</span>
<span class="text-base font-medium">Merchants</span>
</a>
<a class="group flex items-center gap-3 rounded-xl border-2 border-transparent px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-700 transition-all" href="#">
<span class="material-symbols-outlined group-hover:text-primary transition-colors">group</span>
<span class="text-base font-medium">Users</span>
</a>
<a class="group flex items-center gap-3 rounded-xl border-2 border-transparent px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-700 transition-all" href="#">
<span class="material-symbols-outlined group-hover:text-primary transition-colors">confirmation_number</span>
<span class="text-base font-medium">Redemptions</span>
</a>
<div class="my-2 border-t-2 border-slate-700 border-dashed mx-4"></div>
<a class="group flex items-center gap-3 rounded-xl border-2 border-transparent px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-700 transition-all" href="#">
<span class="material-symbols-outlined group-hover:text-primary transition-colors">settings</span>
<span class="text-base font-medium">Settings</span>
</a>
</nav>
<div class="mt-auto border-t-2 border-dark-outline p-4 bg-slate-900/50">
<div class="flex items-center gap-3 rounded-xl border-2 border-slate-700 bg-slate-800 p-3 hover:bg-slate-700 hover:border-primary cursor-pointer transition-all shadow-sm">
<div class="h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-slate-600 bg-center bg-cover shadow-sm" data-alt="Admin user profile picture showing a generic avatar" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhazcxxXaWcCh_EIQImodBQydBrg1LVYQTYFnAwlVXrxjLUJNNdP_uufiVks__53eIqrejqZQ8ATH8u3lDEIDe1cNYJQlNqxyHbc-YgQ2d9Qm7I4WJPjPhPLj-Or0tqMyu5D4zhUi4mSCq3UXidfME9_engu0zzvhWMjWPRZgrSr1mDqONpiAH2jMdEvXrVX2rnhNOkR9P1nnnyacRpeBEaYVr1vNfcZc_jz5LA2BbXbxHbB89QWrkrZumHW44fhsTDgRbMxweE1Fs');"></div>
<div class="flex flex-col overflow-hidden">
<p class="truncate text-sm font-bold text-white">Alex Admin</p>
<p class="truncate text-xs text-slate-400 font-medium">admin@stamply.app</p>
</div>
</div>
</div>
</aside>
<main class="flex h-full flex-1 flex-col overflow-y-auto bg-background-light dark:bg-background-dark">
<header class="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 bg-white/90 dark:bg-background-dark/90 px-8 py-6 backdrop-blur-sm border-b-2 border-dark-outline dark:border-slate-700">
<div class="flex flex-col gap-1">
<h2 class="text-4xl font-black tracking-tight text-dark-outline dark:text-white drop-shadow-sm">Platform Overview</h2>
<p class="text-sm font-bold text-slate-500 dark:text-slate-400 flex items-center gap-2">
<span class="material-symbols-outlined text-base bg-accent-blue/30 rounded-full p-1 text-slate-600">schedule</span>
                    Last updated: Today, 9:41 AM
                </p>
</div>
<div class="flex items-center gap-4">
<button class="flex items-center gap-2 rounded-xl bg-white border-2 border-dark-outline px-5 py-2.5 text-sm font-bold text-dark-outline shadow-cartoon hover:translate-y-1 hover:shadow-cartoon-sm transition-all active:translate-y-1 active:shadow-none dark:bg-slate-800 dark:border-slate-600 dark:text-white">
<span class="material-symbols-outlined text-[20px]">cloud_download</span>
                    Export Report
                </button>
<button class="flex items-center gap-2 rounded-xl bg-primary border-2 border-dark-outline px-5 py-2.5 text-sm font-bold text-dark-outline shadow-cartoon hover:bg-primary-dark hover:translate-y-1 hover:shadow-cartoon-sm transition-all active:translate-y-1 active:shadow-none">
<span class="material-symbols-outlined text-[20px]">add</span>
                    Add Merchant
                </button>
</div>
</header>
<div class="p-8 flex flex-col gap-8 max-w-[1600px] mx-auto w-full">
<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
<div class="group flex flex-col gap-2 rounded-3xl bg-white p-6 shadow-cartoon border-2 border-dark-outline transition-all hover:-translate-y-1 hover:shadow-cartoon-hover dark:bg-slate-800 dark:border-slate-600">
<div class="mb-2 flex items-center justify-between">
<div class="rounded-2xl bg-emerald-100 p-3 text-emerald-700 border-2 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800">
<span class="material-symbols-outlined">storefront</span>
</div>
<span class="flex items-center gap-1 text-xs font-black text-emerald-700 bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">
<span class="material-symbols-outlined text-sm">trending_up</span>
                            +12%
                        </span>
</div>
<p class="text-sm font-bold text-slate-500 dark:text-slate-400">Total Merchants</p>
<p class="text-4xl font-black text-dark-outline dark:text-white tracking-tight">1,240</p>
</div>
<div class="group flex flex-col gap-2 rounded-3xl bg-white p-6 shadow-cartoon border-2 border-dark-outline transition-all hover:-translate-y-1 hover:shadow-cartoon-hover dark:bg-slate-800 dark:border-slate-600">
<div class="mb-2 flex items-center justify-between">
<div class="rounded-2xl bg-blue-100 p-3 text-blue-700 border-2 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800">
<span class="material-symbols-outlined">card_membership</span>
</div>
<span class="flex items-center gap-1 text-xs font-black text-emerald-700 bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">
<span class="material-symbols-outlined text-sm">trending_up</span>
                            +5%
                        </span>
</div>
<p class="text-sm font-bold text-slate-500 dark:text-slate-400">Active Subscriptions</p>
<p class="text-4xl font-black text-dark-outline dark:text-white tracking-tight">980</p>
</div>
<div class="group flex flex-col gap-2 rounded-3xl bg-white p-6 shadow-cartoon border-2 border-dark-outline transition-all hover:-translate-y-1 hover:shadow-cartoon-hover dark:bg-slate-800 dark:border-slate-600">
<div class="mb-2 flex items-center justify-between">
<div class="rounded-2xl bg-primary/30 p-3 text-green-800 border-2 border-green-200 dark:bg-primary/20 dark:text-primary dark:border-green-800">
<span class="material-symbols-outlined">payments</span>
</div>
<span class="flex items-center gap-1 text-xs font-black text-emerald-700 bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">
<span class="material-symbols-outlined text-sm">trending_up</span>
                            +8%
                        </span>
</div>
<p class="text-sm font-bold text-slate-500 dark:text-slate-400">Monthly Revenue</p>
<p class="text-4xl font-black text-dark-outline dark:text-white tracking-tight">$45,200</p>
</div>
<div class="group flex flex-col gap-2 rounded-3xl bg-white p-6 shadow-cartoon border-2 border-dark-outline transition-all hover:-translate-y-1 hover:shadow-cartoon-hover dark:bg-slate-800 dark:border-slate-600">
<div class="mb-2 flex items-center justify-between">
<div class="rounded-2xl bg-purple-100 p-3 text-purple-700 border-2 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800">
<span class="material-symbols-outlined">person_add</span>
</div>
<span class="flex items-center gap-1 text-xs font-black text-slate-600 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full dark:bg-slate-700 dark:text-slate-300">
<span class="material-symbols-outlined text-sm">remove</span>
                            +2%
                        </span>
</div>
<p class="text-sm font-bold text-slate-500 dark:text-slate-400">New Signups</p>
<p class="text-4xl font-black text-dark-outline dark:text-white tracking-tight">15</p>
</div>
</div>
<div class="grid grid-cols-1 gap-8 xl:grid-cols-3">
<div class="xl:col-span-2 rounded-3xl bg-white p-8 shadow-cartoon border-2 border-dark-outline dark:bg-slate-800 dark:border-slate-600">
<div class="mb-8 flex items-center justify-between">
<div>
<h3 class="text-2xl font-black text-dark-outline dark:text-white">Revenue Growth</h3>
<p class="text-sm font-bold text-slate-500 dark:text-slate-400">Last 30 Days Performance</p>
</div>
<div class="flex items-center gap-2 rounded-xl bg-slate-100 p-1.5 border border-slate-200 dark:bg-slate-700 dark:border-slate-600">
<button class="rounded-lg bg-white px-4 py-1.5 text-xs font-bold text-dark-outline shadow-sm border border-slate-200 dark:bg-slate-600 dark:text-white dark:border-slate-500">Daily</button>
<button class="rounded-lg px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white">Weekly</button>
</div>
</div>
<div class="relative h-[260px] w-full">
<svg class="h-full w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 800 240">
<defs>
<linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
<stop offset="0%" stop-color="#2bee6c" stop-opacity="0.4"></stop>
<stop offset="100%" stop-color="#2bee6c" stop-opacity="0"></stop>
</linearGradient>
</defs>
<line stroke="#f1f5f9" stroke-dasharray="8 8" stroke-width="2" x1="0" x2="800" y1="200" y2="200"></line>
<line stroke="#f1f5f9" stroke-dasharray="8 8" stroke-width="2" x1="0" x2="800" y1="150" y2="150"></line>
<line stroke="#f1f5f9" stroke-dasharray="8 8" stroke-width="2" x1="0" x2="800" y1="100" y2="100"></line>
<line stroke="#f1f5f9" stroke-dasharray="8 8" stroke-width="2" x1="0" x2="800" y1="50" y2="50"></line>
<path d="M0,180 C50,180 50,120 100,120 C150,120 150,150 200,150 C250,150 250,80 300,80 C350,80 350,110 400,110 C450,110 450,40 500,40 C550,40 550,70 600,70 C650,70 650,30 700,30 C750,30 750,60 800,50" fill="url(#chartGradient)" stroke="#2bee6c" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"></path>
<circle cx="300" cy="80" fill="#ffffff" r="6" stroke="#102216" stroke-width="3"></circle>
<circle cx="500" cy="40" fill="#ffffff" r="6" stroke="#102216" stroke-width="3"></circle>
<circle cx="700" cy="30" fill="#ffffff" r="6" stroke="#102216" stroke-width="3"></circle>
</svg>
<div class="absolute bottom-0 left-0 right-0 flex justify-between text-xs font-bold text-slate-400 mt-2">
<span>Nov 1</span>
<span>Nov 5</span>
<span>Nov 10</span>
<span>Nov 15</span>
<span>Nov 20</span>
<span>Nov 25</span>
<span>Nov 30</span>
</div>
</div>
</div>
<div class="rounded-3xl bg-white p-8 shadow-cartoon border-2 border-dark-outline dark:bg-slate-800 dark:border-slate-600 flex flex-col gap-6">
<h3 class="text-2xl font-black text-dark-outline dark:text-white">Recent Activities</h3>
<div class="flex flex-col gap-3">
<div class="flex items-center gap-4 p-3 rounded-2xl border-2 border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-colors dark:border-slate-700 dark:hover:bg-slate-700">
<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 border-2 border-blue-200 dark:bg-blue-900/30 dark:border-blue-800">
<span class="material-symbols-outlined text-xl">person_add</span>
</div>
<div class="flex-1">
<p class="text-sm font-bold text-dark-outline dark:text-white">New Merchant</p>
<p class="text-xs font-medium text-slate-500 dark:text-slate-400">The Coffee Pot just joined.</p>
</div>
<span class="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">2m</span>
</div>
<div class="flex items-center gap-4 p-3 rounded-2xl border-2 border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-colors dark:border-slate-700 dark:hover:bg-slate-700">
<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600 border-2 border-green-200 dark:bg-green-900/30 dark:border-green-800">
<span class="material-symbols-outlined text-xl">upgrade</span>
</div>
<div class="flex-1">
<p class="text-sm font-bold text-dark-outline dark:text-white">Plan Upgrade</p>
<p class="text-xs font-medium text-slate-500 dark:text-slate-400">Urban Outfitters -&gt; Pro</p>
</div>
<span class="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">1h</span>
</div>
<div class="flex items-center gap-4 p-3 rounded-2xl border-2 border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-colors dark:border-slate-700 dark:hover:bg-slate-700">
<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600 border-2 border-red-200 dark:bg-red-900/30 dark:border-red-800">
<span class="material-symbols-outlined text-xl">warning</span>
</div>
<div class="flex-1">
<p class="text-sm font-bold text-dark-outline dark:text-white">Failed Payment</p>
<p class="text-xs font-medium text-slate-500 dark:text-slate-400">Merchant #8832 failed</p>
</div>
<span class="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">4h</span>
</div>
</div>
<button class="mt-auto w-full rounded-xl border-2 border-dashed border-slate-300 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 hover:border-solid hover:border-slate-400 transition-all dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700">
                        View All Activity
                    </button>
</div>
</div>
<div class="flex flex-col gap-6">
<div class="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
<h3 class="text-2xl font-black text-dark-outline dark:text-white">Registered Merchants</h3>
<div class="w-full md:w-96">
<label class="relative block w-full group">
<span class="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 group-focus-within:text-primary transition-colors">
<span class="material-symbols-outlined">search</span>
</span>
<input class="w-full rounded-xl border-2 border-slate-200 bg-white py-3 pl-10 pr-4 text-sm font-bold text-slate-800 placeholder:text-slate-400 shadow-sm focus:border-dark-outline focus:ring-0 focus:shadow-cartoon-sm transition-all dark:bg-slate-800 dark:text-white dark:border-slate-700 dark:focus:border-primary" placeholder="Search by name, email, or ID..." type="text"/>
</label>
</div>
</div>
<div class="overflow-hidden rounded-3xl border-2 border-dark-outline bg-white shadow-cartoon dark:border-slate-600 dark:bg-slate-800">
<div class="overflow-x-auto">
<table class="w-full min-w-[800px] table-auto text-left text-sm">
<thead class="border-b-2 border-slate-100 bg-slate-50 font-bold text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
<tr>
<th class="px-6 py-5">Merchant Name</th>
<th class="px-6 py-5">Status</th>
<th class="px-6 py-5">Plan Type</th>
<th class="px-6 py-5">Last Active</th>
<th class="px-6 py-5 text-right">Actions</th>
</tr>
</thead>
<tbody class="divide-y-2 divide-slate-50 dark:divide-slate-700">
<tr class="group hover:bg-background-light dark:hover:bg-slate-700/50 transition-colors">
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<div class="h-12 w-12 flex-shrink-0 rounded-xl border-2 border-slate-200 bg-slate-200 bg-cover bg-center shadow-sm group-hover:border-primary transition-colors" data-alt="Joe's Coffee shop logo" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAehetdYOIVku6VyNHnsUlxuMvKWtFD-uVYveN-Zvy4CpfDKgqIlPOdQUhmrUC4wVYS3cGVOxUnGfvsAqVf6sYsUm8uduWxGY4Bcb8_tf3_I6_SZJYwRe1J-ISDO8wHwiZPJdXxL3Ke90crSi4KGx4IVX51bLC7lM2FbpmEbwKOzKN6V22BaIdtu0XoXOqJPPrp_ghnWKuq2v8tYo29742IQibML9A_SBjnEweJnmLF6EQ8fhxYGF57___LNc2k9bNCqRyUxTmS5Hfm');"></div>
<div class="flex flex-col">
<span class="font-bold text-lg text-dark-outline dark:text-white">Joe's Coffee</span>
<span class="text-xs font-medium text-slate-500 dark:text-slate-400">joe@coffee.com</span>
</div>
</div>
</td>
<td class="px-6 py-5">
<span class="inline-flex items-center gap-1.5 rounded-lg border-2 border-green-200 bg-green-50 px-3 py-1 text-xs font-bold text-green-700 dark:text-green-300 dark:bg-green-900/30 dark:border-green-800">
<span class="h-2 w-2 rounded-full bg-green-500 dark:bg-green-400 ring-1 ring-green-600/20"></span>
                                            Active
                                        </span>
</td>
<td class="px-6 py-5">
<div class="flex items-center gap-2">
<div class="p-1 bg-amber-100 rounded-md border border-amber-200">
<span class="material-symbols-outlined text-lg text-amber-500 fill block">star</span>
</div>
<span class="font-bold text-slate-700 dark:text-slate-300">Pro Plan</span>
</div>
</td>
<td class="px-6 py-5 text-slate-500 font-medium dark:text-slate-400">2 mins ago</td>
<td class="px-6 py-5 text-right">
<div class="flex items-center justify-end gap-2">
<label class="relative inline-flex cursor-pointer items-center">
<input checked="" class="peer sr-only" type="checkbox" value=""/>
<div class="peer h-7 w-12 rounded-full border-2 border-slate-300 bg-slate-100 after:absolute after:left-[4px] after:top-[4px] after:h-5 after:w-5 after:rounded-full after:border-2 after:border-slate-400 after:bg-white after:transition-all after:content-[''] peer-checked:bg-dark-outline peer-checked:border-dark-outline peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none dark:bg-slate-700 dark:border-gray-600"></div>
</label>
<button class="rounded-xl border-2 border-transparent p-2 text-slate-400 hover:border-slate-200 hover:bg-white hover:shadow-sm hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-300 transition-all">
<span class="material-symbols-outlined">more_vert</span>
</button>
</div>
</td>
</tr>
<tr class="group hover:bg-background-light dark:hover:bg-slate-700/50 transition-colors">
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<div class="h-12 w-12 flex-shrink-0 rounded-xl border-2 border-slate-200 bg-slate-200 bg-cover bg-center shadow-sm group-hover:border-primary transition-colors" data-alt="Urban Outfitters store logo" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuB9FDyTAud1fS7MSXcTucWZC-WSj3MnCFGUxzSdNgs1YtVNZrhNG9D-X3h5GGSfCzDRW8Arsw57M6-2iwYI747h-eiy56aXMC3eN5RIdkkS3AqmCyWbPFia0qA09apQU7o-u2VnRI1PaVSlrITCdZq7-nsktNNt927ULXBVG5iV6NAIEspczWH40waif1o0owO3nhmu7IXe28xM0E3UA0FTUpo6yCM572d7PfEpcZBvcWcCtHUK5BBOW-wyBeEofuZ7vn3tVDeGiDBO');"></div>
<div class="flex flex-col">
<span class="font-bold text-lg text-dark-outline dark:text-white">Urban Outfitters</span>
<span class="text-xs font-medium text-slate-500 dark:text-slate-400">contact@urban.com</span>
</div>
</div>
</td>
<td class="px-6 py-5">
<span class="inline-flex items-center gap-1.5 rounded-lg border-2 border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
<span class="h-2 w-2 rounded-full bg-blue-500 dark:bg-blue-400 ring-1 ring-blue-600/20"></span>
                                            Trial
                                        </span>
</td>
<td class="px-6 py-5">
<div class="flex items-center gap-2">
<div class="p-1 bg-slate-100 rounded-md border border-slate-200">
<span class="material-symbols-outlined text-lg text-slate-400 block">inventory_2</span>
</div>
<span class="font-bold text-slate-700 dark:text-slate-300">Basic</span>
</div>
</td>
<td class="px-6 py-5 text-slate-500 font-medium dark:text-slate-400">1 day ago</td>
<td class="px-6 py-5 text-right">
<div class="flex items-center justify-end gap-2">
<label class="relative inline-flex cursor-pointer items-center">
<input checked="" class="peer sr-only" type="checkbox" value=""/>
<div class="peer h-7 w-12 rounded-full border-2 border-slate-300 bg-slate-100 after:absolute after:left-[4px] after:top-[4px] after:h-5 after:w-5 after:rounded-full after:border-2 after:border-slate-400 after:bg-white after:transition-all after:content-[''] peer-checked:bg-dark-outline peer-checked:border-dark-outline peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none dark:bg-slate-700 dark:border-gray-600"></div>
</label>
<button class="rounded-xl border-2 border-transparent p-2 text-slate-400 hover:border-slate-200 hover:bg-white hover:shadow-sm hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-300 transition-all">
<span class="material-symbols-outlined">more_vert</span>
</button>
</div>
</td>
</tr>
<tr class="group hover:bg-background-light dark:hover:bg-slate-700/50 transition-colors">
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<div class="h-12 w-12 flex-shrink-0 rounded-xl border-2 border-slate-200 bg-slate-200 bg-cover bg-center shadow-sm group-hover:border-primary transition-colors" data-alt="Burger King logo placeholder" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBPtK87eV6S6hGeTsmGqwTtcuDPZzt9PZfqfvBy7Z9DtpOD_5kByfYfGAp_21QP-BbqP1jEYGORFf8E8wdCGTAVujn8tKhV8NBGXBCT43CklKVzwHQQSk4KmTAhDgZg87FS798Yutt6tRDslZCVfmqIq_z64LhGnBadbTU7p5Riwh5Nz2WWHop_wdqMDphCKvZkXZj2HWGyj-lxkwbGmfDndUAyFm0p_dFHTjEpU9jHj-auFKwBrPnoQSj_LQWXfxXgKvSqIWtOsnSO');"></div>
<div class="flex flex-col">
<span class="font-bold text-lg text-dark-outline dark:text-white">Burger King #204</span>
<span class="text-xs font-medium text-slate-500 dark:text-slate-400">manager@bk204.com</span>
</div>
</div>
</td>
<td class="px-6 py-5">
<span class="inline-flex items-center gap-1.5 rounded-lg border-2 border-slate-200 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-300 dark:border-slate-600">
<span class="h-2 w-2 rounded-full bg-slate-400 ring-1 ring-slate-500/20"></span>
                                            Disabled
                                        </span>
</td>
<td class="px-6 py-5">
<div class="flex items-center gap-2">
<div class="p-1 bg-slate-100 rounded-md border border-slate-200">
<span class="material-symbols-outlined text-lg text-slate-400 block">inventory_2</span>
</div>
<span class="font-bold text-slate-700 dark:text-slate-300">Basic</span>
</div>
</td>
<td class="px-6 py-5 text-slate-500 font-medium dark:text-slate-400">2 months ago</td>
<td class="px-6 py-5 text-right">
<div class="flex items-center justify-end gap-2">
<label class="relative inline-flex cursor-pointer items-center">
<input class="peer sr-only" type="checkbox" value=""/>
<div class="peer h-7 w-12 rounded-full border-2 border-slate-300 bg-slate-100 after:absolute after:left-[4px] after:top-[4px] after:h-5 after:w-5 after:rounded-full after:border-2 after:border-slate-400 after:bg-white after:transition-all after:content-[''] peer-checked:bg-dark-outline peer-checked:border-dark-outline peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none dark:bg-slate-700 dark:border-gray-600"></div>
</label>
<button class="rounded-xl border-2 border-transparent p-2 text-slate-400 hover:border-slate-200 hover:bg-white hover:shadow-sm hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-300 transition-all">
<span class="material-symbols-outlined">more_vert</span>
</button>
</div>
</td>
</tr>
<tr class="group hover:bg-background-light dark:hover:bg-slate-700/50 transition-colors">
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<div class="h-12 w-12 flex-shrink-0 rounded-xl border-2 border-slate-200 bg-slate-200 bg-cover bg-center shadow-sm group-hover:border-primary transition-colors" data-alt="Sunrise Cafe logo placeholder" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuC04WOKs-MivgdDNuZdZRZK3DIP9o7o5HHWRctu50owivbzQoTrx-XaCxczbcIDvjrxQ_C9oA0HDA_5s8qV9pGdLO5Pl56eu5raLCUP2BSGyWUmV3FHA7nWTJJHvkc37-7sJ6jACSxlwEJk4xao-B8cw4s0rDRtnyl2qM0cgxJClfoTeo51d7QAZip0rP1t3rVzLB1iQsKpXs6Y9bBYG20vOTpCI14paeg517dnG7Hfb8MxLtg4X11VRHKNdyPLfIz736E12Y69Ja1C');"></div>
<div class="flex flex-col">
<span class="font-bold text-lg text-dark-outline dark:text-white">Sunrise Café</span>
<span class="text-xs font-medium text-slate-500 dark:text-slate-400">hello@sunrisecafe.io</span>
</div>
</div>
</td>
<td class="px-6 py-5">
<span class="inline-flex items-center gap-1.5 rounded-lg border-2 border-green-200 bg-green-50 px-3 py-1 text-xs font-bold text-green-700 dark:text-green-300 dark:bg-green-900/30 dark:border-green-800">
<span class="h-2 w-2 rounded-full bg-green-500 dark:bg-green-400 ring-1 ring-green-600/20"></span>
                                            Active
                                        </span>
</td>
<td class="px-6 py-5">
<div class="flex items-center gap-2">
<div class="p-1 bg-amber-100 rounded-md border border-amber-200">
<span class="material-symbols-outlined text-lg text-amber-500 fill block">star</span>
</div>
<span class="font-bold text-slate-700 dark:text-slate-300">Pro Plan</span>
</div>
</td>
<td class="px-6 py-5 text-slate-500 font-medium dark:text-slate-400">3 hours ago</td>
<td class="px-6 py-5 text-right">
<div class="flex items-center justify-end gap-2">
<label class="relative inline-flex cursor-pointer items-center">
<input checked="" class="peer sr-only" type="checkbox" value=""/>
<div class="peer h-7 w-12 rounded-full border-2 border-slate-300 bg-slate-100 after:absolute after:left-[4px] after:top-[4px] after:h-5 after:w-5 after:rounded-full after:border-2 after:border-slate-400 after:bg-white after:transition-all after:content-[''] peer-checked:bg-dark-outline peer-checked:border-dark-outline peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none dark:bg-slate-700 dark:border-gray-600"></div>
</label>
<button class="rounded-xl border-2 border-transparent p-2 text-slate-400 hover:border-slate-200 hover:bg-white hover:shadow-sm hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-300 transition-all">
<span class="material-symbols-outlined">more_vert</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<div class="flex items-center justify-between border-t-2 border-slate-100 bg-white px-6 py-4 dark:border-slate-700 dark:bg-slate-800">
<p class="text-sm font-bold text-slate-500 dark:text-slate-400">Showing <span class="text-dark-outline dark:text-white">1</span> to <span class="text-dark-outline dark:text-white">4</span> of <span class="text-dark-outline dark:text-white">1,240</span> results</p>
<div class="flex gap-2">
<button class="rounded-xl border-2 border-slate-200 px-4 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-50 disabled:hover:border-slate-200 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700" disabled="">Previous</button>
<button class="rounded-xl border-2 border-slate-200 px-4 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 hover:shadow-sm transition-all dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700">Next</button>
</div>
</div>
</div>
</div>
</div>
</main>
</div>

</body></html>

<!-- Staff PIN Entry -->
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Stamply Staff PIN Entry</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&amp;family=Nunito:wght@400;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,typography"></script>
<script>
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              primary: "#373D49", // Dark Grey from logo
              secondary: "#B5F773", // Bright Green from background
              accent: "#C3C9FA", // Light Blue from star outline
              "background-light": "#B5F773", 
              "background-dark": "#1E293B", 
              "surface-light": "#FFFFFF",
              "surface-dark": "#373D49", 
              "btn-bg": "#F3F4F6", // Light grey for buttons
              "btn-bg-dark": "#4B5563",
            },
            fontFamily: {
              display: ['Fredoka', 'sans-serif'],
              body: ['Nunito', 'sans-serif'],
            },
            borderRadius: {
              DEFAULT: "0.5rem",
              'xl': '1rem',
              '2xl': '1.5rem',
              '3xl': '2rem',
              '4xl': '2.5rem',
            },
            boxShadow: {
                'cartoon': '0px 6px 0px 0px #E5E7EB', // Thicker, softer shadow for light mode
                'cartoon-dark': '0px 6px 0px 0px #111827', // Darker shadow for dark mode
                'cartoon-active': '0px 2px 0px 0px #E5E7EB', // Pressed state
                'cartoon-active-dark': '0px 2px 0px 0px #111827',
                'modal': '0px 10px 25px -5px rgba(0, 0, 0, 0.1), 0px 8px 10px -6px rgba(0, 0, 0, 0.1)',
                'brand': '8px 8px 0px 0px rgba(55, 61, 73, 0.2)', // Logo shadow style
            },
            animation: {
              'bounce-slow': 'bounce 3s infinite',
            }
          },
        },
      };
    </script>
<style>
        .btn-press {
            transition: all 0.1s ease;
        }
        .btn-press:active {
            transform: translateY(4px);
            box-shadow: 0px 2px 0px 0px #E5E7EB !important;}
        .dark .btn-press:active {
            box-shadow: 0px 2px 0px 0px #111827 !important;
        }.keypad-btn {
            position: relative;
            overflow: hidden;
        }
        .keypad-btn::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(rgba(255,255,255,0.4), rgba(255,255,255,0));
            opacity: 0.5;
            border-radius: inherit;
        }
        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-8px) rotate(3deg); }
            100% { transform: translateY(0px) rotate(0deg); }
        }
        .animate-float {
            animation: float 5s ease-in-out infinite;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center font-body p-4 transition-colors duration-300">
<main class="w-full max-w-[420px] bg-white dark:bg-surface-dark rounded-[2.5rem] shadow-brand overflow-hidden relative border-[6px] border-white dark:border-gray-700 transition-colors duration-300">
<div class="h-36 bg-gradient-to-b from-accent/40 to-white dark:from-accent/10 dark:to-surface-dark relative flex flex-col justify-center items-center overflow-hidden pt-4">
<div class="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiMzNzNENDkiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-30"></div>
<div class="relative z-10 animate-float mb-2">
<div class="w-20 h-20 relative flex items-center justify-center">
<svg class="w-full h-full drop-shadow-lg filter" fill="none" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
<path class="drop-shadow-sm" d="M50 15L58.5 35H82L64 50L72 75L50 60L28 75L36 50L18 35H41.5L50 15Z" fill="#373D49" stroke="#C3C9FA" stroke-linejoin="round" stroke-width="8"></path>
<path d="M50 15L58.5 35H82L64 50L72 75L50 60L28 75L36 50L18 35H41.5L50 15Z" fill="#373D49" stroke="#373D49" stroke-linejoin="round" stroke-width="2"></path>
</svg>
</div>
</div>
<h1 class="font-display text-3xl font-black text-primary dark:text-white tracking-wide mt-1">Staff Access</h1>
</div>
<div class="px-8 pb-8 pt-2">
<div class="text-center mb-6">
<p class="text-gray-500 dark:text-gray-300 text-sm font-bold bg-gray-100 dark:bg-gray-800/50 inline-block px-4 py-1.5 rounded-full">Enter 4-digit PIN to validate</p>
</div>
<div class="flex justify-center gap-5 mb-8 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl">
<div class="w-5 h-5 rounded-full bg-primary dark:bg-accent border-4 border-white dark:border-gray-600 shadow-sm transform scale-110 transition-all duration-200"></div>
<div class="w-5 h-5 rounded-full bg-primary dark:bg-accent border-4 border-white dark:border-gray-600 shadow-sm transform scale-110 transition-all duration-200"></div>
<div class="w-5 h-5 rounded-full bg-gray-200 dark:bg-gray-600 border-4 border-transparent transition-all duration-200"></div>
<div class="w-5 h-5 rounded-full bg-gray-200 dark:bg-gray-600 border-4 border-transparent transition-all duration-200"></div>
</div>
<div class="grid grid-cols-3 gap-3 mb-8 px-2">
<button class="keypad-btn btn-press w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white dark:bg-gray-700 text-3xl font-display font-black text-primary dark:text-white border-b-4 border-gray-200 dark:border-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">1</button>
<button class="keypad-btn btn-press w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white dark:bg-gray-700 text-3xl font-display font-black text-primary dark:text-white border-b-4 border-gray-200 dark:border-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">2</button>
<button class="keypad-btn btn-press w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white dark:bg-gray-700 text-3xl font-display font-black text-primary dark:text-white border-b-4 border-gray-200 dark:border-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">3</button>
<button class="keypad-btn btn-press w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white dark:bg-gray-700 text-3xl font-display font-black text-primary dark:text-white border-b-4 border-gray-200 dark:border-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">4</button>
<button class="keypad-btn btn-press w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white dark:bg-gray-700 text-3xl font-display font-black text-primary dark:text-white border-b-4 border-gray-200 dark:border-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">5</button>
<button class="keypad-btn btn-press w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white dark:bg-gray-700 text-3xl font-display font-black text-primary dark:text-white border-b-4 border-gray-200 dark:border-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">6</button>
<button class="keypad-btn btn-press w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white dark:bg-gray-700 text-3xl font-display font-black text-primary dark:text-white border-b-4 border-gray-200 dark:border-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">7</button>
<button class="keypad-btn btn-press w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white dark:bg-gray-700 text-3xl font-display font-black text-primary dark:text-white border-b-4 border-gray-200 dark:border-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">8</button>
<button class="keypad-btn btn-press w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white dark:bg-gray-700 text-3xl font-display font-black text-primary dark:text-white border-b-4 border-gray-200 dark:border-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">9</button>
<div class="flex items-center justify-center">
<button class="text-gray-300 dark:text-gray-600 hover:text-accent dark:hover:text-accent transition-colors p-2 rounded-full transform hover:scale-110">
<span class="material-icons-round text-3xl">help</span>
</button>
</div>
<button class="keypad-btn btn-press w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-white dark:bg-gray-700 text-3xl font-display font-black text-primary dark:text-white border-b-4 border-gray-200 dark:border-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">0</button>
<button class="btn-press w-full aspect-[1.1/1] flex items-center justify-center rounded-2xl bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-400 dark:text-red-300 transition-colors duration-200 border-b-4 border-red-100 dark:border-red-900/30">
<span class="material-icons-round text-3xl">backspace</span>
</button>
</div>
<div class="flex flex-col gap-3">
<button class="btn-press w-full py-4 rounded-2xl bg-primary hover:bg-gray-800 dark:bg-accent dark:hover:bg-white dark:text-primary text-white font-display font-bold text-xl shadow-cartoon dark:shadow-cartoon-dark hover:shadow-cartoon-hover dark:hover:shadow-cartoon-active-dark border-2 border-primary dark:border-accent flex items-center justify-center gap-3 relative overflow-hidden group">
<span class="relative z-10">CONFIRM PIN</span>
<span class="material-icons-round text-2xl relative z-10 group-hover:scale-110 transition-transform">check_circle</span>
</button>
<button class="w-full py-3 rounded-xl text-gray-500 dark:text-gray-400 font-display font-bold text-lg hover:text-primary dark:hover:text-white transition-colors hover:bg-gray-100 dark:hover:bg-gray-800">
                Cancel
            </button>
</div>
</div>
</main>
<div class="fixed bottom-6 text-center w-full pointer-events-none">
<h2 class="font-display text-5xl text-primary dark:text-background-dark opacity-10 dark:opacity-30 select-none tracking-tight drop-shadow-sm font-black">STAMPLY</h2>
</div>
</body></html>

<!-- Staff PIN Management -->
<!DOCTYPE html>
<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Staff PIN Management - Stamply</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;500;600;700&amp;family=Comic+Neue:wght@400;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#b9f565","primary-dark": "#8bc34a","accent": "#bfccff","accent-dark": "#8a9bd6","charcoal": "#3c3f50","charcoal-light": "#555970",
                        "background-light": "#eefce3","background-dark": "#102216",
                        "card-light": "#ffffff",
                        "card-dark": "#1A2C22",
                    },
                    fontFamily: {
                        "display": ["Fredoka", "cursive"],"body": ["Comic Neue", "cursive"],},
                    borderRadius: {
                        "DEFAULT": "0.5rem",
                        "xl": "1rem",
                        "2xl": "1.5rem",
                        "3xl": "2rem", 
                        "fun": "1.5rem 1rem 1.5rem 1rem",},
                    boxShadow: {
                        "cartoon": "4px 4px 0px 0px #3c3f50","cartoon-sm": "2px 2px 0px 0px #3c3f50",
                        "cartoon-hover": "2px 2px 0px 0px #3c3f50","cartoon-inset": "inset 3px 3px 0px 0px rgba(0,0,0,0.1)",
                    }
                },
            },
        }
    </script>
<style>
        .cartoon-border {
            border: 3px solid #3c3f50;
        }
        .text-stroke {
            -webkit-text-stroke: 1.5px #3c3f50;
            text-shadow: 2px 2px 0px #8bc34a; 
        }
    </style>
</head>
<body class="bg-primary/30 dark:bg-background-dark min-h-screen flex flex-col font-body antialiased transition-colors duration-200 bg-[radial-gradient(#b9f565_1px,transparent_1px)] [background-size:20px_20px]">
<header class="sticky top-0 z-50 w-full bg-white dark:bg-card-dark border-b-4 border-charcoal dark:border-border-dark px-4 py-3 sm:px-10 shadow-cartoon-sm">
<div class="mx-auto max-w-7xl flex items-center justify-between">
<div class="flex items-center gap-3 text-charcoal dark:text-text-light-primary">
<div class="size-10 text-charcoal relative">
<svg class="w-full h-full drop-shadow-[2px_2px_0_rgba(185,245,101,1)]" fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
<path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="#8a9bd6" stroke="#3c3f50" stroke-width="3"></path>
</svg>
</div>
<h2 class="text-3xl font-display font-bold leading-tight tracking-wide text-charcoal drop-shadow-[2px_2px_0_#b9f565]">STAMPLY</h2>
</div>
<button class="group flex items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-white border-2 border-charcoal text-sm font-bold text-charcoal hover:bg-accent hover:shadow-cartoon-sm hover:-translate-y-0.5 active:translate-y-0 active:shadow-none transition-all duration-150">
<span class="material-symbols-outlined text-[24px]">arrow_back</span>
<span class="hidden sm:inline font-display">Back to Dashboard</span>
</button>
</div>
</header>
<main class="flex-1 flex flex-col items-center justify-center px-4 py-10 sm:px-6">
<div class="w-full max-w-md bg-white dark:bg-card-dark rounded-3xl shadow-cartoon border-4 border-charcoal dark:border-border-dark overflow-hidden relative">
<div class="absolute top-0 left-0 w-full h-3 bg-accent border-b-4 border-charcoal"></div>
<div class="p-6 sm:p-8 pt-10 border-b-4 border-dashed border-charcoal/20 dark:border-border-dark text-center">
<div class="inline-flex items-center justify-center size-16 bg-primary rounded-full border-4 border-charcoal mb-4 shadow-cartoon-sm">
<span class="material-symbols-outlined text-charcoal text-[32px]">lock</span>
</div>
<h1 class="text-3xl sm:text-[36px] font-display font-bold text-charcoal dark:text-text-light-primary leading-tight mb-3 drop-shadow-sm">
                    Staff PIN
                </h1>
<p class="text-charcoal-light dark:text-text-light-secondary text-lg font-medium leading-relaxed font-body">
                    Let's keep things safe! Set a 4-digit secret code for your team.
                </p>
</div>
<div class="p-6 sm:p-8 flex flex-col gap-6 bg-white dark:bg-card-dark">
<div class="flex flex-col gap-2">
<label class="text-charcoal dark:text-text-light-primary text-lg font-display font-bold ml-1" for="current-pin">Current PIN</label>
<div class="relative flex w-full items-stretch rounded-2xl group transition-all duration-200 focus-within:-translate-y-1">
<input class="flex w-full flex-1 rounded-2xl border-4 border-charcoal/20 bg-gray-50 dark:bg-background-dark text-charcoal dark:text-text-light-primary placeholder:text-gray-400 dark:placeholder:text-text-light-secondary/50 h-16 px-6 pr-14 text-2xl tracking-[0.5em] font-display font-bold focus:outline-none focus:border-charcoal focus:bg-white focus:shadow-cartoon-sm transition-all" id="current-pin" inputmode="numeric" maxlength="4" placeholder="••••" type="password"/>
<button aria-label="Toggle password visibility" class="absolute right-2 top-2 bottom-2 px-3 rounded-xl flex items-center justify-center text-charcoal/50 hover:text-charcoal hover:bg-gray-100 transition-colors focus:outline-none" type="button">
<span class="material-symbols-outlined">visibility</span>
</button>
</div>
</div>
<div class="flex flex-col gap-2">
<label class="text-charcoal dark:text-text-light-primary text-lg font-display font-bold ml-1" for="new-pin">New PIN</label>
<div class="relative flex w-full items-stretch rounded-2xl group transition-all duration-200 focus-within:-translate-y-1">
<input class="flex w-full flex-1 rounded-2xl border-4 border-charcoal/20 bg-gray-50 dark:bg-background-dark text-charcoal dark:text-text-light-primary placeholder:text-gray-400 dark:placeholder:text-text-light-secondary/50 h-16 px-6 pr-14 text-2xl tracking-[0.5em] font-display font-bold focus:outline-none focus:border-charcoal focus:bg-white focus:shadow-cartoon-sm transition-all" id="new-pin" inputmode="numeric" maxlength="4" placeholder="••••" type="password"/>
<button aria-label="Toggle password visibility" class="absolute right-2 top-2 bottom-2 px-3 rounded-xl flex items-center justify-center text-charcoal/50 hover:text-charcoal hover:bg-gray-100 transition-colors focus:outline-none" type="button">
<span class="material-symbols-outlined">visibility</span>
</button>
</div>
</div>
<div class="flex flex-col gap-2">
<label class="text-charcoal dark:text-text-light-primary text-lg font-display font-bold ml-1" for="confirm-pin">Confirm New PIN</label>
<div class="relative flex w-full items-stretch rounded-2xl group transition-all duration-200 focus-within:-translate-y-1">
<input class="flex w-full flex-1 rounded-2xl border-4 border-charcoal/20 bg-gray-50 dark:bg-background-dark text-charcoal dark:text-text-light-primary placeholder:text-gray-400 dark:placeholder:text-text-light-secondary/50 h-16 px-6 pr-14 text-2xl tracking-[0.5em] font-display font-bold focus:outline-none focus:border-charcoal focus:bg-white focus:shadow-cartoon-sm transition-all" id="confirm-pin" inputmode="numeric" maxlength="4" placeholder="••••" type="password"/>
<button aria-label="Toggle password visibility" class="absolute right-2 top-2 bottom-2 px-3 rounded-xl flex items-center justify-center text-charcoal/50 hover:text-charcoal hover:bg-gray-100 transition-colors focus:outline-none" type="button">
<span class="material-symbols-outlined">visibility</span>
</button>
</div>
<div class="mt-2 flex items-start gap-2 bg-accent/20 p-3 rounded-xl border-2 border-accent border-dashed">
<span class="material-symbols-outlined text-charcoal text-[20px] mt-0.5">info</span>
<p class="text-sm font-bold text-charcoal dark:text-text-light-secondary">
                            Make sure it's exactly 4 numbers!
                        </p>
</div>
</div>
<div class="pt-4 flex flex-col gap-4">
<button class="w-full h-14 bg-primary hover:bg-primary-dark text-charcoal font-display font-bold text-xl rounded-2xl border-4 border-charcoal shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-3 group relative overflow-hidden">
<div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-xl"></div>
<span class="material-symbols-outlined relative z-10">save</span>
<span class="relative z-10">Save My PIN!</span>
</button>
<a class="text-base font-bold text-charcoal-light dark:text-text-light-secondary hover:text-charcoal dark:hover:text-primary text-center transition-colors underline decoration-2 decoration-transparent hover:decoration-primary underline-offset-4" href="#">
                        Oops, forgot the old one?
                    </a>
</div>
</div>
</div>
</main>

</body></html>

<!-- Staff PIN Entry -->
<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Stamply QR Code Download</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&amp;family=Nunito:wght@400;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,typography"></script>
<script>
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            colors: {
              primary: "#373D49", // Dark Grey from logo
              secondary: "#B5F773", // Bright Green from background
              accent: "#C3C9FA", // Light Blue from star outline
              "background-light": "#B5F773", 
              "background-dark": "#1E293B", 
              "surface-light": "#FFFFFF",
              "surface-dark": "#373D49",
            },
            fontFamily: {
              display: ['Fredoka', 'sans-serif'],
              body: ['Nunito', 'sans-serif'],
            },
            borderRadius: {
              DEFAULT: "0.5rem",
              'xl': '1rem',
              '2xl': '1.5rem',
              '3xl': '2rem',
              '4xl': '3rem',
            },
            boxShadow: {
                'cartoon': '4px 4px 0px 0px #373D49',
                'cartoon-sm': '2px 2px 0px 0px #373D49',
                'cartoon-hover': '2px 2px 0px 0px #373D49',
                'cartoon-active': '0px 0px 0px 0px #373D49',
                'inner-soft': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
            }
          },
        },
      };
    </script>
<style>
        .btn-press {
            transition: all 0.1s ease;
        }
        .btn-press:active {
            transform: translateY(4px) translateX(4px);
            box-shadow: 0px 0px 0px 0px #373D49;
        }
        @keyframes bounce-slow {
            0%, 100% { transform: translateY(-3%); }
            50% { transform: translateY(3%); }
        }
        .animate-bounce-slow {
            animation: bounce-slow 3s infinite ease-in-out;
        }
        .pattern-bg {
            background-color: #B5F773;
            background-image: radial-gradient(#C3C9FA 2px, transparent 2px);
            background-size: 20px 20px;
        }
    </style>
</head>
<body class="pattern-bg dark:bg-background-dark min-h-screen flex items-center justify-center font-body p-4 transition-colors duration-300">
<main class="w-full max-w-md bg-white dark:bg-surface-dark rounded-3xl shadow-cartoon overflow-hidden relative border-[3px] border-primary transition-colors duration-300">
<div class="h-36 bg-accent dark:bg-primary/50 relative flex justify-center items-center overflow-hidden border-b-[3px] border-primary">
<div class="absolute -top-6 -left-6 w-32 h-32 bg-white/40 rounded-full border-2 border-primary/20"></div>
<div class="absolute bottom-4 right-8 w-16 h-16 bg-secondary rounded-full border-2 border-primary shadow-cartoon-sm animate-bounce-slow"></div>
<div class="absolute top-8 left-12 w-8 h-8 bg-yellow-300 rounded-full border-2 border-primary"></div>
<div class="relative z-10 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
<div class="w-20 h-20 bg-white rounded-2xl border-[3px] border-primary shadow-cartoon flex items-center justify-center">
<span class="material-symbols-outlined text-5xl text-primary">qr_code_scanner</span>
</div>
</div>
</div>
<div class="p-8 pt-6">
<div class="text-center mb-8">
<h1 class="font-display text-4xl font-bold text-primary dark:text-white mb-2 drop-shadow-sm">Scan Me!</h1>
<p class="text-gray-500 dark:text-gray-300 text-base font-semibold px-2 leading-tight">Grab your unique code below so customers can start collecting points.</p>
</div>
<div class="flex justify-center mb-8">
<div class="relative group">
<div class="absolute inset-0 bg-accent rounded-2xl transform rotate-3 scale-105 border-[3px] border-primary"></div>
<div class="bg-white p-5 rounded-2xl border-[3px] border-primary relative transform -rotate-2 group-hover:rotate-0 transition-transform duration-300 cursor-pointer">
<div class="bg-gray-100 rounded-lg overflow-hidden border-2 border-dashed border-gray-300">
<img alt="Merchant QR Code" class="w-40 h-40 mix-blend-multiply dark:mix-blend-normal dark:bg-white p-2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzY62sFbj98pEpQv3liSwoYSRmh6baH_UIZBb7ZmE6VDIo5Bf-z4q8odUqX_8k9SVSRjvgS83J-Pf0bxnJKTnG5Lqm0Z5L8JXkkhzCzCypaYFvlRyxLGlLoR5uYSsT-RO4zgGpVvg23W5bxpC4BzdR1V1TdvxtksGL5RIfXqMYatc1Dv94Y6BySHxRhI_v512-X5MNnW8ww1jb1_M9A1TALBJqNMVb-iV-KaVvdoapFSwZQGDCIsUoyURr9DXSqi3GwWazVHg0YElP"/>
</div>
<div class="absolute -top-3 -right-3 bg-secondary text-primary border-2 border-primary rounded-full p-2 shadow-cartoon-sm opacity-0 group-hover:opacity-100 transition-all duration-200 transform scale-0 group-hover:scale-100">
<span class="material-symbols-outlined block text-xl font-bold">zoom_in</span>
</div>
</div>
</div>
</div>
<div class="grid grid-cols-2 gap-4 mb-8">
<button class="btn-press relative overflow-hidden bg-white dark:bg-surface-dark p-4 rounded-2xl border-[3px] border-primary shadow-cartoon hover:bg-gray-50 dark:hover:bg-gray-700 group">
<div class="absolute top-0 right-0 w-8 h-8 bg-secondary rounded-bl-2xl z-0 transition-transform group-hover:scale-150 origin-top-right"></div>
<div class="relative z-10 flex flex-col items-center">
<span class="material-symbols-outlined text-4xl mb-1 text-primary dark:text-white">image</span>
<span class="font-display font-extrabold text-lg text-primary dark:text-white">PNG</span>
<span class="text-xs text-gray-400 font-bold uppercase tracking-wider bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full mt-1">Image</span>
</div>
</button>
<button class="btn-press relative overflow-hidden bg-white dark:bg-surface-dark p-4 rounded-2xl border-[3px] border-primary shadow-cartoon hover:bg-gray-50 dark:hover:bg-gray-700 group">
<div class="absolute top-0 right-0 w-8 h-8 bg-accent rounded-bl-2xl z-0 transition-transform group-hover:scale-150 origin-top-right"></div>
<div class="relative z-10 flex flex-col items-center">
<span class="material-symbols-outlined text-4xl mb-1 text-primary dark:text-white">code</span>
<span class="font-display font-extrabold text-lg text-primary dark:text-white">SVG</span>
<span class="text-xs text-gray-400 font-bold uppercase tracking-wider bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full mt-1">Vector</span>
</div>
</button>
</div>
<div class="mb-8">
<label class="block text-sm font-display font-bold text-primary dark:text-gray-200 mb-2 ml-1">Direct Link</label>
<div class="relative group">
<div class="absolute inset-0 bg-primary rounded-xl translate-y-1 translate-x-1 group-hover:translate-y-1.5 group-hover:translate-x-1.5 transition-transform"></div>
<div class="relative bg-white dark:bg-gray-800 border-[3px] border-primary rounded-xl flex items-center overflow-hidden">
<div class="pl-3 pr-2 text-gray-400">
<span class="material-symbols-outlined">link</span>
</div>
<input class="w-full py-3 px-0 border-none bg-transparent text-primary dark:text-gray-200 font-mono text-sm focus:ring-0" readonly="" type="text" value="stamply.app/m/coffee-haven"/>
<button class="p-2 mr-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-primary dark:text-white transition-colors">
<span class="material-symbols-outlined">content_copy</span>
</button>
</div>
</div>
</div>
<div class="flex flex-col gap-4">
<button class="btn-press w-full py-4 rounded-2xl bg-secondary border-[3px] border-primary text-primary font-display font-black text-xl shadow-cartoon flex items-center justify-center gap-2 group hover:brightness-105">
<span>Print Poster PDF</span>
<span class="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">print</span>
</button>
<button class="w-full py-3 text-gray-500 dark:text-gray-400 font-bold font-display hover:text-primary dark:hover:text-white transition-colors flex items-center justify-center gap-1 group">
<span class="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">arrow_back</span>
                Back to Dashboard
            </button>
</div>
</div>
</main>
<div class="fixed bottom-6 text-center w-full pointer-events-none z-0">
<h2 class="font-display text-5xl text-primary opacity-20 select-none tracking-widest drop-shadow-sm" style="-webkit-text-stroke: 2px #373D49; color: transparent;">STAMPLY</h2>
</div>

</body></html>