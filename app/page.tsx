"use client";

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FastAverageColor } from 'fast-average-color'; 
import { translations } from '../lib/translations';

import NavBar from '../components/landing/NavBar';
import { FloatingFoodHero } from '../components/landing/FloatingFoodHero'; 
import HowItWorks from '../components/landing/HowItWorks'; // 🚀 استيراد مكون كيف يعمل
import RestaurantForm from '../components/landing/RestaurantForm';
import Footer from '../components/landing/Footer';

type Lang = 'ar' | 'he' | 'en';

const floatingImages = [
  {
    src: "/hero/burger.png", 
    alt: "Burger",
    className: "w-24 h-24 md:w-48 md:h-48 top-[5%] md:top-[10%] rtl:right-[2%] ltr:left-[2%] md:rtl:right-[15%] md:ltr:left-[15%] animate-float-slow opacity-90 drop-shadow-2xl",
  },
  {
    src: "/hero/pizza.png",
    alt: "Pizza",
    className: "w-32 h-32 md:w-56 md:h-56 bottom-[10%] md:bottom-[15%] rtl:left-[-5%] ltr:right-[-5%] md:rtl:left-[15%] md:ltr:right-[15%] animate-float opacity-80 drop-shadow-2xl",
  },
  {
    src: "/hero/icecream.png",
    alt: "Ice Cream",
    className: "w-16 h-16 md:w-32 md:h-32 top-[15%] md:top-[20%] rtl:left-[5%] ltr:right-[5%] md:rtl:left-[25%] md:ltr:right-[25%] animate-float-fast opacity-90 drop-shadow-xl",
  },
  {
    src: "/hero/salad.png",
    alt: "Salad",
    className: "w-24 h-24 md:w-36 md:h-36 bottom-[5%] md:bottom-[25%] rtl:right-[2%] ltr:left-[2%] md:rtl:right-[20%] md:ltr:left-[20%] animate-float-reverse opacity-85 drop-shadow-xl",
  }
];

export default function LandingPage() {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);

  // 🌍 إدارة اللغة مع الحفظ في localStorage
  const [lang, setLang] = useState<Lang>('ar');

  useEffect(() => {
    const savedLang = localStorage.getItem('appLang') as Lang;
    if (savedLang) setLang(savedLang);
  }, []);

  const handleLangChange = (newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem('appLang', newLang);
  };

  const t = translations[lang];
  const direction = lang === 'en' ? 'ltr' : 'rtl';

  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [info, setInfo] = useState({
    restaurantName: '',
    location: '',
    openingDays: '',
    openingHours: '',
    phone: '',
    logo: '',
    template: 'classic',
    theme: { primary: '#203c25', light: '#f4f1ea' } 
  });

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContinue = () => {
    if (!info.restaurantName || info.restaurantName.trim() === '') {
      alert(t.alertName);
      return;
    }
    if (!info.phone || info.phone.trim() === '') {
      alert(t.alertPhone || "الرجاء إدخال رقم الهاتف للبدء!"); 
      return;
    }
    localStorage.setItem('menuDraftInfo', JSON.stringify(info));
    router.push('/builder');
  };

  const handleLogoUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingLogo(true);
    try {
      const fac = new FastAverageColor();
      const objectUrl = URL.createObjectURL(file);
      const color = await fac.getColorAsync(objectUrl);
      setInfo((prev) => ({ ...prev, theme: { primary: color.hex, light: color.hex + '26' } }));
    } catch (err) {
      console.error("Color extraction failed", err);
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_PRESET || "");

    try {
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST", body: formData,
      });
      const uploadedData = await res.json();
      if (uploadedData.secure_url) {
        setInfo((prev) => ({ ...prev, logo: uploadedData.secure_url }));
      }
    } catch (err) {
      console.error("Upload failed", err);
    }
    setUploadingLogo(false);
  };

  return (
    <main dir={direction} className="flex flex-col items-center justify-between min-h-screen text-center bg-[#fdfbf7] overflow-x-hidden font-sans selection:bg-[#d8cbb8]">
      <NavBar t={t} lang={lang} setLang={handleLangChange} scrollToForm={scrollToForm} />
      
      <div className="relative w-full">
        <FloatingFoodHero 
          title={t.heroTitle || t.formTitle || "اصنع منيو مطعمك بدقائق"} 
          description={t.heroDesc || "منصة احترافية تتيح لك بناء قائمة طعام رقمية لمطعمك بكل سهولة وبدون أي خبرة برمجية."} 
          images={floatingImages} 
        />
        
        <div className="absolute bottom-20 md:bottom-10 left-1/2 -translate-x-1/2 z-30">
          <button 
            onClick={scrollToForm}
            className="bg-[#203c25] hover:bg-[#152718] text-[#fdfbf7] font-black py-4 px-10 rounded-full text-lg shadow-2xl transition-transform hover:scale-105 active:scale-95 animate-bounce flex items-center gap-2 border-4 border-white"
          >
            {t.navStart || "ابدأ الآن"} ↓
          </button>
        </div>
      </div>

      {/* 🚀 قسم "كيف يعمل" المحدث */}
      <HowItWorks t={t} direction={direction as any} />

      {/* 🚀 إزالة margin السالب لضمان عدم التداخل مع قسم "كيف يعمل" */}
      <div className="relative z-30 w-full py-12 md:py-20">
        <RestaurantForm 
          t={t}
          info={info} 
          setInfo={setInfo} 
          handleLogoUpload={handleLogoUpload} 
          uploadingLogo={uploadingLogo} 
          handleContinue={handleContinue} 
          formRef={formRef} 
        />
      </div>
      <Footer t={t} />
    </main>
  );
}