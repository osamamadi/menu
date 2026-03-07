"use client";
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import BuilderForm from '@/components/BuilderForm';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/Footer';
import { translations } from '@/lib/translations';

import ClassicTemplate from '@/components/templates/ClassicTemplate';
import AccordionTemplate from '@/components/templates/AccordionTemplate';
import StoryTemplate from '@/components/templates/StoryTemplate';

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

  // 🚀 الحماية الصارمة للمسار: الطرد الفوري قبل رسم أي كود
  useEffect(() => {
    if (!id) return;
    
    // فحص الجلسة المؤقتة
    const isAuth = sessionStorage.getItem('isMenuAuthorized');
    const authId = sessionStorage.getItem('authorizedMenuId');
    const authSlug = sessionStorage.getItem('authorizedMenuSlug');
    
    // إذا ما في جلسة مسجلة أو الرابط ما بطابق المطعم المسموح
    if (isAuth !== 'true' || (authId !== id && authSlug !== id)) {
      router.replace('/login');
      return; 
    }
    
    // اجتياز الفحص بنجاح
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

  // 🚀 شاشة التحميل الصارمة: لن يرى المستخدم أي شيء من كود التعديل حتى ينجح الفحص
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
      
      <div className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-8 mt-6 relative">
        <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-sm border border-[#eee9df]">
          <h1 className="text-xl sm:text-2xl font-black text-[#203c25] flex items-center gap-2">
            {t.editMenuTitle}
          </h1>
          <button 
            onClick={() => setShowPreview(!showPreview)} 
            className="bg-[#203c25] text-white px-6 py-2 rounded-xl font-bold hover:bg-[#152718] transition-all flex items-center gap-2 shadow-md"
          >
            {showPreview ? t.editMenuTitle : (lang === 'en' ? "Live Preview" : lang === 'he' ? "תצוגה מקדימה" : "معاينة حية")}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {showPreview ? (
            <div className="border-4 border-[#203c25] rounded-[3rem] overflow-hidden shadow-2xl bg-white min-h-[700px] relative animate-fade-in max-w-md mx-auto w-full">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-black text-white text-[10px] px-4 py-1 rounded-full opacity-50 font-bold uppercase tracking-widest pointer-events-none">
                Live Preview
              </div>
              {menuData.template === 'classic' && <ClassicTemplate menu={menuData} theme={menuData.theme} setSelectedItem={() => {}} />}
              {menuData.template === 'accordion' && <AccordionTemplate menu={menuData} theme={menuData.theme} setSelectedItem={() => {}} />}
              {menuData.template === 'story' && <StoryTemplate menu={menuData} theme={menuData.theme} setSelectedItem={() => {}} />}
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full animate-fade-in">
              <BuilderForm 
                data={menuData} 
                setData={setMenuData} 
                onPublish={handleUpdate} 
                isPublishing={isPublishing} 
                t={{...t, publishBtn: t.saveChangesBtn}} 
              />
            </div>
          )}
        </div>
      </div>
      <Footer t={t} />
    </main>
  );
}