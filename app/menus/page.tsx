"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/Footer';
import { translations } from '@/lib/translations';

type Lang = 'ar' | 'he' | 'en';

export default function AllMenusPage() {
  const [lang, setLang] = useState<Lang>('ar');
  const t = translations[lang];
  const direction = lang === 'en' ? 'ltr' : 'rtl';
  
  const [menus, setMenus] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const res = await fetch('/api/menus');
        const data = await res.json();
        if (data.success) {
          setMenus(data.menus || []);
        }
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchMenus();
  }, []);

  return (
    <main dir={direction} className="flex flex-col min-h-screen bg-[#fdfbf7] font-sans selection:bg-[#d8cbb8]">
      <NavBar t={t} lang={lang} setLang={setLang} />
      
      <div className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-8 mt-6">
        <h1 className="text-3xl sm:text-4xl font-black text-[#203c25] mb-8 text-center">
          🍽️ {t.navMenus}
        </h1>
        
        {loading ? (
          <div className="text-center font-bold text-xl mt-20 animate-pulse">جاري تحميل المطاعم... ⏳</div>
        ) : menus.length === 0 ? (
          <div className="text-center font-bold text-xl mt-20 text-gray-500">لا يوجد مطاعم مشتركة حتى الآن. كن الأول! 🚀</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menus.map((menu: any) => (
              <Link key={menu._id} href={`/menus/${menu.slug || menu._id}`}>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#eee9df] hover:shadow-md hover:border-[#203c25] transition-all cursor-pointer group">
                  <div className="w-16 h-16 rounded-2xl bg-gray-100 mb-4 overflow-hidden border border-gray-200">
                    {menu.logo ? <img src={menu.logo} alt="logo" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-2xl">🏪</div>}
                  </div>
                  <h2 className="text-xl font-black text-gray-900 group-hover:text-[#203c25] transition-colors">{menu.restaurantName}</h2>
                  {menu.location && <p className="text-gray-500 text-sm mt-1 font-medium">📍 {menu.location}</p>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <Footer t={t} />
    </main>
  );
}