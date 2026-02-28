"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BuilderForm from '@/components/BuilderForm';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/Footer';
import { translations } from '@/lib/translations';

type Lang = 'ar' | 'he' | 'en';

export default function BuilderPage() {
  const router = useRouter();
  
  const [lang, setLang] = useState<Lang>('ar');
  const t = translations[lang];
  const direction = lang === 'en' ? 'ltr' : 'rtl';

  const [menuData, setMenuData] = useState({
    restaurantName: '',
    location: '',
    openingDays: '',
    openingHours: '',
    phone: '',
    logo: '',
    template: 'classic',
    theme: { primary: '#203c25', light: '#f4f1ea' }, 
    categories: [
      {
        title: '',
        items: [{ name: '', price: '', description: '', image: '' }]
      }
    ]
  });
  
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    const draft = localStorage.getItem('menuDraftInfo');
    if (draft) {
      setMenuData(prev => ({ ...prev, ...JSON.parse(draft) }));
    }
  }, []);

  const handlePublish = async () => {
    setIsPublishing(true);
    try {
      const res = await fetch('/api/menus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(menuData)
      });
      const data = await res.json();
      if (data.success) {
        router.push(`/menus/${data.slug || data.id}`);
      } else {
        alert('حدث خطأ أثناء النشر.');
      }
    } catch (err) {
      console.error(err);
      alert('فشل الاتصال بالخادم.');
    }
    setIsPublishing(false);
  };

  return (
    <main dir={direction} className="flex flex-col min-h-screen bg-[#fdfbf7] font-sans selection:bg-[#d8cbb8]">
      <NavBar t={t} lang={lang} setLang={setLang} />
      
      <div className="flex-1 w-full max-w-4xl mx-auto p-4 sm:p-8 mt-6">
        <h1 className="text-3xl font-black text-[#203c25] mb-8 text-center flex items-center justify-center gap-3">
          <span className="bg-[#f4f1ea] p-2 rounded-xl text-2xl">✨</span>
          {t.builderTitle}
        </h1>
        
        <BuilderForm 
          data={menuData} 
          setData={setMenuData} 
          onPublish={handlePublish} 
          isPublishing={isPublishing}
          t={t} // 🚀 مررنا الترجمة هون!
        />
      </div>

      <Footer t={t} />
    </main>
  );
}