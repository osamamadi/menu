"use client";
import Link from 'next/link';

export default function NavBar({ t, lang, setLang, scrollToForm }: any) {
  return (
    <nav className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center py-6 px-6 sm:px-12 border-b border-[#ebdxc2] border-opacity-30 gap-4">
      <Link href="/" className="font-black text-2xl tracking-tighter text-[#203c25] flex items-center gap-2">
        <span className="text-3xl">🍽️</span> MenuBuilder
      </Link>
      
      <div className="flex items-center gap-6">
        <div className="flex gap-3 bg-[#f4f1ea] px-3 py-1.5 rounded-full border border-[#d8cbb8]">
          <button onClick={() => setLang('ar')} className={`text-xs font-black transition-colors ${lang === 'ar' ? 'text-[#203c25]' : 'text-gray-400 hover:text-gray-600'}`}>AR</button>
          <button onClick={() => setLang('he')} className={`text-xs font-black transition-colors ${lang === 'he' ? 'text-[#203c25]' : 'text-gray-400 hover:text-gray-600'}`}>HE</button>
          <button onClick={() => setLang('en')} className={`text-xs font-black transition-colors ${lang === 'en' ? 'text-[#203c25]' : 'text-gray-400 hover:text-gray-600'}`}>EN</button>
        </div>

        <div className="flex gap-6 font-bold text-gray-800 text-sm sm:text-base">
          {scrollToForm ? (
            <button onClick={scrollToForm} className="hover:text-[#203c25] transition-colors">{t.navStart}</button>
          ) : (
            <Link href="/" className="hover:text-[#203c25] transition-colors">{t.navStart}</Link>
          )}
          <a href="/menus" className="hover:text-[#203c25] transition-colors">{t.navMenus}</a>
        </div>
      </div>
    </nav>
  );
}