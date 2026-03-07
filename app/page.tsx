"use client";

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FastAverageColor } from 'fast-average-color'; 
import { translations } from '../lib/translations';

import NavBar from '../components/landing/NavBar';
import HeroSection from '../components/landing/HeroSection';
import HowItWorks from '../components/landing/HowItWorks'; 
import RestaurantForm from '../components/landing/RestaurantForm';
import Footer from '../components/landing/Footer';
import TrustFaqContactSection from '../components/landing/TrustFaqContactSection';

type Lang = 'ar' | 'he' | 'en';

const floatingImages = [
  {
    src: "/hero/burger.png", 
    alt: "Burger",
    className: "w-24 h-24 md:w-48 md:h-48 top-[5%] rtl:right-[2%] ltr:left-[2%] md:rtl:right-[10%] md:ltr:left-[10%] animate-float-slow opacity-80 drop-shadow-2xl",
  },
  {
    src: "/hero/pizza.png",
    alt: "Pizza",
    className: "w-32 h-32 md:w-56 md:h-56 bottom-[5%] rtl:left-[-5%] ltr:right-[-5%] md:rtl:left-[8%] md:ltr:right-[8%] animate-float opacity-70 drop-shadow-2xl",
  },
  {
    src: "/hero/icecream.png",
    alt: "Ice Cream",
    className: "w-16 h-16 md:w-32 md:h-32 top-[40%] rtl:left-[5%] ltr:right-[5%] md:rtl:left-[18%] md:ltr:right-[18%] animate-float-fast opacity-85 drop-shadow-xl",
  },
  {
    src: "/hero/salad.png",
    alt: "Salad",
    className: "w-24 h-24 md:w-40 md:h-40 bottom-[25%] rtl:right-[5%] ltr:left-[5%] md:rtl:right-[15%] md:ltr:left-[15%] animate-float-reverse opacity-80 drop-shadow-xl",
  }
];

export default function LandingPage() {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);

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
    theme: { primary: '#203c25', light: '#f4f1ea' },
    isPublic: false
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
      alert(t.alertPhone); 
      return;
    }

    // 🚀 الفحص الجديد للموقع (إجباري)
    if (!info.location || info.location.trim() === '') {
      alert(t.alertLocation);
      return;
    }

    sessionStorage.setItem('menuDraftInfo', JSON.stringify(info));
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
      setInfo((prev) => ({
        ...prev,
        theme: { primary: color.hex, light: color.hex + '26' }
      }));
    } catch (err) {
      console.error("Color extraction failed", err);
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_PRESET || "");

    try {
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: formData,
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
    <main
      dir={direction}
      className="flex flex-col items-center justify-between min-h-screen text-center bg-[#fdfbf7] overflow-x-hidden font-sans selection:bg-[#d8cbb8]"
    >
      <NavBar t={t} lang={lang} setLang={handleLangChange} scrollToForm={scrollToForm} />

      <HeroSection t={t} scrollToForm={scrollToForm} />

      <HowItWorks t={t} direction={direction as any} />

      <TrustFaqContactSection lang={lang} direction={direction} />

      <div className="relative z-30 w-full py-16 md:py-32 overflow-hidden bg-[#fdfbf7]">
        <div className="absolute inset-0 pointer-events-none max-w-[1400px] mx-auto overflow-hidden z-0">
          {floatingImages.map((img, i) => (
            <img key={i} src={img.src} alt={img.alt} className={`absolute ${img.className}`} />
          ))}
        </div>

        <div className="relative z-10">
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
      </div>

      <Footer t={t} />
    </main>
  );
}