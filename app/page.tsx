"use client";

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { FastAverageColor } from 'fast-average-color'; 
import { translations } from '../lib/translations';

// استيراد المكونات المقسمة
import NavBar from '../components/landing/NavBar';
import HeroSection from '../components/landing/HeroSection';
import RestaurantForm from '../components/landing/RestaurantForm';
import Footer from '../components/landing/Footer';

type Lang = 'ar' | 'he' | 'en';

export default function LandingPage() {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);

  // 🌍 إدارة اللغة (عربي كافتراضي)
  const [lang, setLang] = useState<Lang>('ar');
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
    // 1. فحص اسم المطعم
    if (!info.restaurantName || info.restaurantName.trim() === '') {
      alert(t.alertName);
      return;
    }
    
    // 2. 🚀 فحص رقم الهاتف (الإجباري الجديد)
    if (!info.phone || info.phone.trim() === '') {
      alert(t.alertPhone || "الرجاء إدخال رقم الهاتف للبدء!"); // حطينا fallback بالعربي احتياط
      return;
    }

    // إذا كل شيء تمام، احفظ وانتقل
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
    // ✨ السحر هون: الـ dir بيتغير حسب اللغة لقلب اتجاه الصفحة بالكامل!
    <main dir={direction} className="flex flex-col items-center justify-between min-h-screen text-center bg-[#fdfbf7] overflow-x-hidden font-sans selection:bg-[#d8cbb8]">
      
      <NavBar t={t} lang={lang} setLang={setLang} scrollToForm={scrollToForm} />
      
      <HeroSection t={t} scrollToForm={scrollToForm} />

      <RestaurantForm 
        t={t}
        info={info} 
        setInfo={setInfo} 
        handleLogoUpload={handleLogoUpload} 
        uploadingLogo={uploadingLogo} 
        handleContinue={handleContinue} 
        formRef={formRef} 
      />

      <Footer t={t} />
      
    </main>
  );
}