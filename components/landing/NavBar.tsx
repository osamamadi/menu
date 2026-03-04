"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function NavBar({ t, lang, setLang, scrollToForm }: any) {
  // 🚀 حالة فتح وإغلاق قائمة الموبايل
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // قائمة اللغات
  const languages = [
    { code: 'en', label: 'English' },
    { code: 'he', label: 'עברית' },
    { code: 'ar', label: 'العربية' }
  ];

  // إغلاق القائمة تلقائياً إذا المستخدم كبر الشاشة (للاحتياط)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav className="w-full max-w-6xl mx-auto flex justify-between items-center py-5 px-6 sm:px-12 border-b border-[#eee9df] relative z-50 bg-[#fdfbf7]">
      
      {/* 🚀 اللوجو (موجود في الموبايل والكمبيوتر): تم استبدال النص بصورة اللوجو الخاص بك */}
      <Link href="/" className="flex items-center z-50 hover:scale-105 transition-transform duration-300">
        <img 
          src="/logo.png" 
          alt="MenuBuilder Logo" 
          className="h-10 md:h-12 w-auto object-contain drop-shadow-sm" 
        />
      </Link>
      
      {/* 💻 واجهة الكمبيوتر (Desktop View) */}
      <div className="hidden sm:flex items-center gap-6">
        
        {/* القائمة المنسدلة للغات (Hover) */}
        <div className="relative group py-2 cursor-pointer">
          <span className="text-gray-900 font-bold text-base hover:text-[#203c25] transition-colors uppercase px-2 tracking-widest">
            {lang}
          </span>
          <div className="absolute top-full mt-0 left-1/2 -translate-x-1/2 bg-white border border-gray-200 shadow-md min-w-[120px] py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code as any)}
                className={`text-center py-2.5 px-4 text-sm hover:bg-gray-50 transition-colors ${
                  lang === l.code ? 'font-black text-gray-900' : 'text-gray-600 font-medium'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* روابط الـ NavBar */}
        <div className="flex gap-4 sm:gap-6 font-bold text-gray-800 text-sm sm:text-base items-center">
          {scrollToForm ? (
            <button onClick={scrollToForm} className="hover:text-[#203c25] transition-colors">{t.navStart}</button>
          ) : (
            <Link href="/" className="hover:text-[#203c25] transition-colors">{t.navStart}</Link>
          )}
          <Link href="/menus" className="hover:text-[#203c25] transition-colors">{t.navMenus}</Link>
          
          <Link href="/login" className="bg-[#203c25] text-white px-4 py-2 rounded-xl text-sm hover:bg-[#152718] transition-colors shadow-sm">
            {t.navEditMenu} ⚙️
          </Link>
        </div>
      </div>

      {/* 📱 زر الهمبرجر للموبايل (Mobile Hamburger Button) */}
      <div className="flex sm:hidden items-center z-50">
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
          className="text-[#203c25] focus:outline-none p-2"
          aria-label="Toggle Menu"
        >
          {/* أيقونة الهمبرجر الذكية اللي بتتحول لـ X */}
          <div className="w-6 h-5 flex flex-col justify-between relative">
            <span className={`w-full h-1 bg-current rounded-full transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-full h-1 bg-current rounded-full transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-full h-1 bg-current rounded-full transition-all duration-300 ease-in-out ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* 📱 القائمة المنسدلة للموبايل (Mobile Dropdown Menu) */}
      <div 
        className={`absolute top-full left-0 w-full bg-white shadow-2xl border-t border-[#eee9df] transition-all duration-300 ease-in-out sm:hidden z-40 overflow-hidden flex flex-col ${
          isMobileMenuOpen ? 'max-h-[500px] opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <div className="flex flex-col items-center gap-5 font-bold text-gray-800 px-6">
          
          {/* 🌐 خيارات اللغة للموبايل */}
          <div className="flex gap-2 bg-[#fdfbf7] p-1.5 rounded-full border border-[#eee9df] mb-2" dir="ltr">
            {languages.map(l => (
              <button 
                key={l.code}
                onClick={() => { setLang(l.code as any); setIsMobileMenuOpen(false); }}
                className={`px-5 py-2 rounded-full text-xs font-black transition-all ${
                  lang === l.code ? 'bg-[#203c25] text-white shadow-md' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {l.code.toUpperCase()}
              </button>
            ))}
          </div>

          {/* 🔗 الروابط */}
          {scrollToForm ? (
            <button 
              onClick={() => { scrollToForm(); setIsMobileMenuOpen(false); }} 
              className="w-full text-center hover:text-[#203c25] transition-colors py-2 text-lg"
            >
              {t.navStart}
            </button>
          ) : (
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center hover:text-[#203c25] transition-colors py-2 text-lg">
              {t.navStart}
            </Link>
          )}
          
          <Link href="/menus" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center hover:text-[#203c25] transition-colors py-2 text-lg">
            {t.navMenus}
          </Link>
          
          {/* ⚙️ زر التعديل */}
          <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center bg-[#203c25] text-white px-6 py-4 rounded-xl hover:bg-[#152718] transition-colors shadow-sm mt-2 text-lg">
            {t.navEditMenu} ⚙️
          </Link>
        </div>
      </div>

    </nav>
  );
}