"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BuilderForm from '@/components/BuilderForm';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/Footer';
import { translations } from '@/lib/translations';

import ClassicTemplate from '@/components/templates/ClassicTemplate';
import AccordionTemplate from '@/components/templates/AccordionTemplate';
import StoryTemplate from '@/components/templates/StoryTemplate';

type Lang = 'ar' | 'he' | 'en';

export default function BuilderPage() {
  const router = useRouter();
  
  const [lang, setLang] = useState<Lang>('ar');
  const [direction, setDirection] = useState<'rtl'|'ltr'>('rtl');

  useEffect(() => {
    const savedLang = localStorage.getItem('appLang') as Lang;
    if (savedLang) setLang(savedLang);
  }, []);

  useEffect(() => {
    setDirection(lang === 'en' ? 'ltr' : 'rtl');
  }, [lang]);

  const handleLangChange = (newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem('appLang', newLang);
  };

  const t = translations[lang];

  const [menuData, setMenuData] = useState({
    restaurantName: '',
    location: '',
    openingDays: '',
    openingDaysIndices: [] as number[],
    openingHours: '',
    phone: '',
    logo: '',
    template: 'classic',
    theme: { primary: '#203c25', light: '#f4f1ea' }, 
    isPublic: false, 
    categories: [
      {
        title: '',
        items: [{ name: '', price: '', description: '', image: '' }]
      }
    ]
  });
  
  const [isPublishing, setIsPublishing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [publishedLink, setPublishedLink] = useState('');

  const [isChecking, setIsChecking] = useState(true);

  // 🚀 الفحص الدقيق والحماية من الرابط المباشر
  useEffect(() => {
    // نقرأ من الـ sessionStorage (الذي يختفي بمجرد فتح تاب جديد)
    const draft = sessionStorage.getItem('menuDraftInfo');
    
    if (draft) {
      try {
        const parsedDraft = JSON.parse(draft);
        if (!parsedDraft.restaurantName || parsedDraft.restaurantName.trim() === '' || !parsedDraft.phone || parsedDraft.phone.trim() === '') {
          sessionStorage.removeItem('menuDraftInfo'); // تنظيف للضمان
          router.replace('/');
          return; 
        }
        setMenuData(prev => ({ ...prev, ...parsedDraft }));
        setIsChecking(false); 
      } catch (error) {
        sessionStorage.removeItem('menuDraftInfo');
        router.replace('/');
      }
    } else {
       // طرد فوري إذا لم يأتِ من الصفحة الرئيسية
       router.replace('/');
    }
  }, [router]);

  const handlePublishClick = () => setShowAuthModal(true);

  const handleGoToPayment = async () => {
    if (!credentials.email || !credentials.password) {
      alert("الرجاء إدخال اسم المستخدم وكلمة المرور");
      return;
    }

    setIsPublishing(true);
    try {
      // 🚀 حفظ بيانات الدفع مؤقتاً في sessionStorage أيضاً
      sessionStorage.setItem('pendingMenuData', JSON.stringify({ menuData, credentials }));

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          restaurantName: menuData.restaurantName || 'مطعم جديد',
          phone: menuData.phone || '',
        }),
      });

      const { url, error } = await response.json();

      if (error) {
        alert("حدث خطأ في تجهيز الدفع: " + error);
        setIsPublishing(false);
        return;
      }

      if (url) {
        window.location.href = url; 
      } else {
        alert("حدث خطأ غير متوقع، لم نتمكن من جلب رابط الدفع.");
        setIsPublishing(false);
      }
    } catch (err) {
      console.error(err);
      alert('فشل الاتصال بخادم الدفع.');
      setIsPublishing(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(publishedLink);
    alert('تم نسخ الرابط بنجاح!');
  };

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfbf7] font-black text-xl text-[#203c25] animate-pulse">
        جاري التجهيز... ⏳
      </div>
    );
  }

  return (
    <main dir={direction} className="flex flex-col min-h-screen bg-[#fdfbf7] font-sans selection:bg-[#d8cbb8]">
      <NavBar t={t} lang={lang} setLang={handleLangChange} />
      
      <div className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-8 mt-6 relative">
        <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-sm border border-[#eee9df]">
          <h1 className="text-xl sm:text-2xl font-black text-[#203c25] flex items-center gap-2">
            {t.builderTitle}
          </h1>
          <button onClick={() => setShowPreview(!showPreview)} className="bg-[#203c25] text-white px-6 py-2 rounded-xl font-bold hover:bg-[#152718] transition-all flex items-center gap-2 shadow-md">
            {showPreview ? (lang === 'en' ? "Edit Data" : lang === 'he' ? "ערוך נתונים" : "تعديل البيانات") : (lang === 'en' ? "Live Preview" : lang === 'he' ? "תצוגה מקדימה" : "معاينة حية")}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {showPreview ? (
            <div className="border-4 border-[#203c25] rounded-[3rem] overflow-hidden shadow-2xl bg-white min-h-[700px] relative animate-fade-in max-w-md mx-auto w-full">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-black text-white text-[10px] px-4 py-1 rounded-full opacity-50 font-bold uppercase tracking-widest pointer-events-none">Live Preview Mode</div>
              {menuData.template === 'classic' && <ClassicTemplate menu={menuData} theme={menuData.theme} setSelectedItem={() => {}} />}
              {menuData.template === 'accordion' && <AccordionTemplate menu={menuData} theme={menuData.theme} setSelectedItem={() => {}} />}
              {menuData.template === 'story' && <StoryTemplate menu={menuData} theme={menuData.theme} setSelectedItem={() => {}} />}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full animate-fade-in">
              <BuilderForm data={menuData} setData={setMenuData} onPublish={handlePublishClick} isPublishing={isPublishing} t={t} />
            </div>
          )}
        </div>
      </div>

      <Footer t={t} />

      {showAuthModal && (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-fade-in" dir={direction}>
          {publishedLink ? (
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-[#203c25] text-white rounded-full flex items-center justify-center text-4xl mx-auto mb-4 shadow-lg">✓</div>
              <h3 className="text-2xl font-black text-[#203c25]">{t.successTitle || "تم إنشاء المنيو بنجاح!"}</h3>
              <p className="text-gray-900 font-bold">{t.successDesc || "المنيو الخاص بك أصبح متاحاً الآن على هذا الرابط:"}</p>
              <div className="flex items-center gap-2 bg-[#fdfbf7] p-3 rounded-xl border border-[#203c25]">
                <input type="text" readOnly value={publishedLink} className="flex-1 bg-transparent outline-none text-black font-black text-left w-full" dir="ltr" />
                <button onClick={copyToClipboard} className="bg-[#f4f1ea] hover:bg-[#d8cbb8] text-[#203c25] p-2 px-4 rounded-lg font-bold transition-colors">{t.copyBtn || "نسخ"}</button>
              </div>
              <div className="flex gap-3 mt-6">
                <a href={publishedLink} target="_blank" rel="noopener noreferrer" className="flex-1 bg-[#203c25] text-white font-bold py-4 rounded-xl hover:bg-[#152718] transition-colors block text-center">{t.viewMenuBtn || "عرض المنيو"}</a>
                <button onClick={() => { setShowAuthModal(false); router.push('/'); }} className="bg-[#f4f1ea] text-gray-900 font-bold py-4 px-6 rounded-xl hover:bg-[#eee9df] transition-colors">{t.authCancelBtn || "إغلاق"}</button>
              </div>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-black text-[#203c25] mb-2">{t.authModalTitle}</h3>
              <p className="text-gray-900 mb-6 font-bold text-sm leading-relaxed">{t.authModalDesc}</p>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder={t.authEmailPlaceholder} 
                  value={credentials.email} 
                  onChange={(e) => setCredentials({...credentials, email: e.target.value})} 
                  className="w-full p-4 rounded-xl border border-[#203c25] bg-white focus:ring-2 focus:ring-[#203c25] outline-none text-left text-black font-bold placeholder:text-gray-500 placeholder:font-medium shadow-sm" 
                  dir="ltr" 
                />
                <input 
                  type="password" 
                  placeholder={t.authPassPlaceholder} 
                  value={credentials.password} 
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})} 
                  className="w-full p-4 rounded-xl border border-[#203c25] bg-white focus:ring-2 focus:ring-[#203c25] outline-none text-left text-black font-bold placeholder:text-gray-500 placeholder:font-medium shadow-sm" 
                  dir="ltr" 
                />
                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <button 
                    onClick={handleGoToPayment} 
                    disabled={isPublishing} 
                    className="flex-[2] bg-[#203c25] text-white font-black py-4 rounded-xl hover:bg-[#152718] transition-colors disabled:opacity-50 flex justify-center items-center gap-2 shadow-lg shadow-[#203c25]/20"
                  >
                    {isPublishing ? (t.publishingText || "جاري التحويل...") : t.authPayBtn}
                  </button>
                  <button 
                    onClick={() => setShowAuthModal(false)} 
                    className="flex-1 bg-[#f4f1ea] text-gray-900 font-bold py-4 px-6 rounded-xl hover:bg-[#eee9df] transition-colors"
                  >
                    {t.authCancelBtn}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    )}
    </main>
  );
}