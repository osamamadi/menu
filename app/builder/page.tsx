// app/builder/page.tsx
"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BuilderForm from '@/components/BuilderForm';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/Footer';
import { translations } from '@/lib/translations';

import ClassicTemplate from '@/components/templates/ClassicTemplate';
import AccordionTemplate from '@/components/templates/AccordionTemplate';
import AuthModal from '@/components/builder/AuthModal';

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
    restaurantType: '', 
    menuLanguage: 'ar', 
    city: '', 
    address: '', 
    isHomeBusiness: false,
    openingDays: '',
    openingDaysIndices: [] as number[],
    openingHours: '',
    phone: '',
    logo: '',
    backgroundPic: '', 
    shortDescription: '', 
    socials: { haat: '', whatsapp: '', insta: '' }, 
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
  const [showPreview, setShowPreview] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [publishedLink, setPublishedLink] = useState('');
  const [isChecking, setIsChecking] = useState(true);

  const [currentStep, setCurrentStep] = useState<number>(1); 
  
  // 🚀 حالة إظهار/إخفاء نسبة التقدم
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const draft = sessionStorage.getItem('menuDraftInfo');
    if (draft) {
      try {
        const parsedDraft = JSON.parse(draft);
        if (!parsedDraft.restaurantName || parsedDraft.restaurantName.trim() === '') {
          sessionStorage.removeItem('menuDraftInfo'); 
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

  const calculateProgress = () => {
    let p = 0;
    
    if (menuData.restaurantName?.trim()) p += 10;
    if (menuData.restaurantType?.trim()) p += 5;
    const phoneDigits = (menuData.phone || '').match(/\d/g)?.length || 0;
    if (phoneDigits === 10) p += 10;
    if (menuData.isHomeBusiness || (menuData.city?.trim() && menuData.address?.trim())) p += 5;
    
    if (menuData.shortDescription?.trim()) p += 5;
    if (menuData.openingDaysIndices?.length > 0) p += 5;
    if (menuData.openingHours?.trim()) p += 5;
    if (menuData.socials?.haat || menuData.socials?.whatsapp || menuData.socials?.insta) p += 5;

    if (menuData.logo) p += 10;
    if (menuData.backgroundPic) p += 10;

    const hasCategoryTitle = menuData.categories?.some((c: any) => c.title?.trim());
    if (hasCategoryTitle) p += 10;

    const hasItemName = menuData.categories?.some((c: any) => c.items?.some((i: any) => i.name?.trim()));
    if (hasItemName) p += 10;

    const hasItemPrice = menuData.categories?.some((c: any) => c.items?.some((i: any) => i.price && i.price !== '0'));
    if (hasItemPrice) p += 10;

    return Math.min(100, p);
  };

  const progressPercentage = calculateProgress();

  // 🚀 مراقبة التغييرات في التقدم لإظهار النسبة المئوية لمدة 4 ثوانٍ
  useEffect(() => {
    if (isChecking) return;
    
    setShowTooltip(true);
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, [progressPercentage, isChecking]);

  if (isChecking) {
    return <div className="min-h-screen flex items-center justify-center bg-[#fdfbf7] font-black text-xl text-[#203c25] animate-pulse">جاري التجهيز... ⏳</div>;
  }

  return (
    <main dir={direction} className="flex flex-col min-h-screen bg-[#fdfbf7] font-sans selection:bg-[#d8cbb8]">
      <NavBar t={t} lang={lang} setLang={handleLangChange} />
      
      {/* 🚀 شريط التقدم بدون overflow-hidden ليسمح بظهور الـ Tooltip */}
      <div className="w-full bg-[#e8e2d2] h-3 sm:h-4 sticky top-0 z-40 shadow-inner overflow-visible">
        <div 
          className="h-full bg-gradient-to-r from-[#203c25] via-[#3a6b43] to-[#203c25] transition-all duration-700 ease-out relative flex items-center justify-end"
          style={{ width: `${progressPercentage}%` }}
        >
          {/* 🚀 النقطة المضيئة والمربع المنبثق (Tooltip) */}
          <div className="relative flex flex-col items-center justify-center transform rtl:-translate-x-1/2 ltr:translate-x-1/2 z-50">
            
            {/* النقطة */}
            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full shadow-[0_0_15px_rgba(32,60,37,0.9)] border-[4px] sm:border-[5px] border-[#203c25]"></div>
            
            {/* المربع الذي يظهر النسبة المئوية */}
            <div className={`absolute top-full mt-2 sm:mt-2.5 bg-[#203c25] text-white text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-md shadow-lg transition-all duration-500 flex items-center justify-center min-w-[40px] ${showTooltip ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
              {progressPercentage}%
              
              {/* المثلث الصغير الذي يربط المربع بالنقطة */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[5px] border-r-[5px] border-b-[6px] border-transparent border-b-[#203c25]"></div>
            </div>

          </div>
        </div>
      </div>

      <div className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-8 mt-4 relative pb-24">
        <div className="grid grid-cols-1 gap-8">
          {showPreview ? (
            <div className="border-4 border-[#203c25] rounded-[3rem] overflow-hidden shadow-2xl bg-white min-h-[700px] relative animate-fade-in max-w-md mx-auto w-full">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-black text-white text-[10px] px-4 py-1 rounded-full opacity-50 font-bold uppercase tracking-widest pointer-events-none">Live Preview Mode</div>
              {menuData.template === 'classic' && <ClassicTemplate menu={menuData} theme={menuData.theme} setSelectedItem={() => {}} />}
              {menuData.template === 'accordion' && <AccordionTemplate menu={menuData} theme={menuData.theme} setSelectedItem={() => {}} />}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full animate-fade-in mt-4">
              <BuilderForm 
                data={menuData} 
                setData={setMenuData} 
                t={t} 
                currentStep={currentStep} 
                setCurrentStep={setCurrentStep} 
              />
            </div>
          )}
        </div>
      </div>

      <Footer t={t} />

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-[#eee9df] z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <div className="max-w-3xl mx-auto flex gap-3 sm:gap-4">
          <button 
            onClick={() => setShowPreview(!showPreview)} 
            className="flex-1 bg-[#f4f1ea] text-[#203c25] font-black py-4 rounded-2xl text-lg sm:text-xl hover:bg-[#d8cbb8] transition-all flex items-center justify-center gap-2 border-2 border-[#203c25]"
          >
            {showPreview ? (lang === 'en' ? "Edit Menu" : lang === 'he' ? "ערוך תפריט" : "تعديل المنيو") : (lang === 'en' ? "Preview 📱" : lang === 'he' ? "תצוגה 📱" : "معاينة 📱")}
          </button>

          <button 
            onClick={handlePublishClick} 
            disabled={isPublishing} 
            className="flex-1 bg-[#203c25] text-[#fdfbf7] font-black py-4 rounded-2xl text-lg sm:text-xl hover:bg-[#152718] disabled:opacity-50 shadow-xl shadow-black/10 transition-transform active:scale-95 flex items-center justify-center gap-2"
          >
            {isPublishing ? t.publishingBtn : t.publishBtn}
          </button>
        </div>
      </div>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        credentials={credentials}
        setCredentials={setCredentials}
        isPublishing={isPublishing}
        handleGoToPayment={handleGoToPayment}
        publishedLink={publishedLink}
        direction={direction}
        t={t}
      />
    </main>
  );
}