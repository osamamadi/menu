"use client";
import Link from 'next/link';

export default function NavBar({ t, lang, setLang, scrollToForm }: any) {
  // قائمة اللغات
  const languages = [
    { code: 'en', label: 'English' },
    { code: 'he', label: 'עברית' },
    { code: 'ar', label: 'العربية' }
  ];

  return (
    <nav className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center py-6 px-6 sm:px-12 border-b border-[#ebdxc2] border-opacity-30 gap-4 relative z-50">
      <Link href="/" className="font-black text-2xl tracking-tighter text-[#203c25] flex items-center gap-2">
        <span className="text-3xl">🍽️</span> MenuBuilder
      </Link>
      
      <div className="flex items-center gap-6">
        
        {/* 🚀 القائمة المنسدلة للغات (تفتح عند تمرير الماوس Hover) */}
        <div className="relative group py-2 cursor-pointer">
          {/* النص الأساسي: أسود، وعند التمرير يصبح أخضر */}
          <span className="text-gray-900 font-bold text-base hover:text-[#203c25] transition-colors uppercase px-2 tracking-widest">
            {lang}
          </span>

          {/* القائمة المخفية: تظهر بنعومة عند عمل Hover على المنطقة */}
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
          <a href="/menus" className="hover:text-[#203c25] transition-colors">{t.navMenus}</a>
          
          {/* زر التعديل */}
          <Link href="/login" className="bg-[#203c25] text-white px-4 py-2 rounded-xl text-sm hover:bg-[#152718] transition-colors shadow-sm">
            {t.navEditMenu} ⚙️
          </Link>
        </div>
      </div>
    </nav>
  );
}