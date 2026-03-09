"use client";
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import BuilderForm from '@/components/BuilderForm';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/Footer';
import { translations } from '@/lib/translations';

import ClassicTemplate from '@/components/templates/ClassicTemplate';
import AccordionTemplate from '@/components/templates/AccordionTemplate';

type Lang = 'ar' | 'he' | 'en';

export default function EditMenuPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [lang, setLang] = useState<Lang>('ar');
  const [direction, setDirection] = useState<'rtl'|'ltr'>('rtl');

  useEffect(() => {
    const savedLang = localStorage.getItem('appLang') as Lang;
    if (savedLang) setLang(savedLang);
  }, []);

  useEffect(() => {
    setDirection(lang === 'en' ? 'ltr' : 'rtl');
  }, [lang]);

  const t = translations[lang];

  const [menuData, setMenuData] = useState<any>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true); 

  // 🚀 أضفنا حالة الـ Step هنا لحل مشكلة الـ Crash
  // القيمة 0 تعني أن الأقسام العلوية ستكون مغلقة افتراضياً في صفحة التعديل لراحة المستخدم
  const [currentStep, setCurrentStep] = useState<number>(0); 

  // 🚀 الحماية الصارمة للمسار: الطرد الفوري قبل رسم أي كود
  useEffect(() => {
    if (!id) return;
    
    const isAuth = sessionStorage.getItem('isMenuAuthorized');
    const authId = sessionStorage.getItem('authorizedMenuId');
    const authSlug = sessionStorage.getItem('authorizedMenuSlug');
    
    if (isAuth !== 'true' || (authId !== id && authSlug !== id)) {
      router.replace('/login');
      return; 
    }
    
    setIsAuthorized(true);
    setIsCheckingAuth(false);
  }, [id, router]);

  useEffect(() => {
    if (!id || !isAuthorized) return; 

    const fetchMenu = async () => {
      try {
        const res = await fetch(`/api/menus/${id}`);
        const data = await res.json();
        if (data.success) {
          setMenuData(data.menu);
        } else {
          alert(t.errorTitle || 'المنيو غير موجود');
          router.replace('/');
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchMenu();
  }, [id, isAuthorized, router, t.errorTitle]);

  const handleUpdate = async () => {
    setIsPublishing(true);
    try {
      const res = await fetch(`/api/menus/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(menuData)
      });
      const data = await res.json();
      if (data.success) {
        alert(t.successTitle || 'تم حفظ التعديلات بنجاح!');
        router.push(`/menus/${id}`);
      } else {
        alert(t.errorTitle || 'حدث خطأ أثناء الحفظ.');
      }
    } catch (err) {
      console.error(err);
    }
    setIsPublishing(false);
  };

  if (isCheckingAuth || !menuData) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#fdfbf7] font-black text-xl text-[#203c25] animate-pulse">
            {t.publishingText || "جاري تحميل المنيو..."} ⏳
        </div>
      );
  }

  return (
    <main dir={direction} className="flex flex-col min-h-screen bg-[#fdfbf7] font-sans selection:bg-[#d8cbb8]">
      <NavBar t={t} lang={lang} setLang={setLang} />
      
      <div className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-8 mt-6 relative pb-24">
        
        <div className="grid grid-cols-1 gap-8">
          {showPreview ? (
            <div className="border-4 border-[#203c25] rounded-[3rem] overflow-hidden shadow-2xl bg-white min-h-[700px] relative animate-fade-in max-w-md mx-auto w-full">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-black text-white text-[10px] px-4 py-1 rounded-full opacity-50 font-bold uppercase tracking-widest pointer-events-none">
                Live Preview
              </div>
              {menuData.template === 'classic' && <ClassicTemplate menu={menuData} theme={menuData.theme} setSelectedItem={() => {}} />}
              {menuData.template === 'accordion' && <AccordionTemplate menu={menuData} theme={menuData.theme} setSelectedItem={() => {}} />}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full animate-fade-in">
              <BuilderForm 
                data={menuData} 
                setData={setMenuData} 
                t={t} 
                currentStep={currentStep}         // 🚀 تمرير الحالة هنا
                setCurrentStep={setCurrentStep}   // 🚀 وتمرير دالة التحديث هنا
              />
            </div>
          )}
        </div>
      </div>

      <Footer t={t} />

      {/* 🚀 إضافة البار السفلي الجديد (50/50) الخاص بالتعديل */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-[#eee9df] z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <div className="max-w-3xl mx-auto flex gap-3 sm:gap-4">
          <button 
            onClick={() => setShowPreview(!showPreview)} 
            className="flex-1 bg-[#f4f1ea] text-[#203c25] font-black py-4 rounded-2xl text-lg sm:text-xl hover:bg-[#d8cbb8] transition-all flex items-center justify-center gap-2 border-2 border-[#203c25]"
          >
            {showPreview ? (lang === 'en' ? "Edit Menu" : lang === 'he' ? "ערוך תפריט" : "تعديل المنيو") : (lang === 'en' ? "Preview 📱" : lang === 'he' ? "תצוגה 📱" : "معاينة 📱")}
          </button>

          <button 
            onClick={handleUpdate} 
            disabled={isPublishing} 
            className="flex-1 bg-[#203c25] text-[#fdfbf7] font-black py-4 rounded-2xl text-lg sm:text-xl hover:bg-[#152718] disabled:opacity-50 shadow-xl shadow-black/10 transition-transform active:scale-95 flex items-center justify-center gap-2"
          >
            {isPublishing ? (t.publishingBtn || "جاري الحفظ...") : (t.saveChangesBtn || "حفظ التعديلات")}
          </button>
        </div>
      </div>
    </main>
  );
}