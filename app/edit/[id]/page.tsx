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
  const t = translations[lang];
  const direction = lang === 'en' ? 'ltr' : 'rtl';

  const [menuData, setMenuData] = useState<any>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // 🚀 حالة التوثيق: لن يتم عرض الصفحة إلا إذا كانت true
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authCredentials, setAuthCredentials] = useState({ email: '', password: '' });
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    if (!id || !isAuthorized) return; // 🚀 لا تجلب البيانات إلا إذا كان مصرحاً له

    const fetchMenu = async () => {
      try {
        const res = await fetch(`/api/menus/${id}`);
        const data = await res.json();
        if (data.success) {
          setMenuData(data.menu);
        } else {
          alert('المنيو غير موجود');
          router.push('/');
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchMenu();
  }, [id, isAuthorized, router]);

  // 🚀 دالة محاكاة التحقق من بيانات الدخول (اربطها لاحقاً بـ API)
  const handleLogin = async () => {
    if (!authCredentials.email || !authCredentials.password) {
      alert("الرجاء إدخال البريد الإلكتروني وكلمة المرور");
      return;
    }
    
    setIsAuthenticating(true);
    try {
        // هنا يجب أن تقوم بطلب API للتحقق من أن هذا المستخدم يملك هذا المنيو
        // مثال: const res = await fetch('/api/auth/verify-owner', { ... });
        // حالياً سنفترض نجاح العملية لمحاكاة السلوك
        
        // محاكاة تأخير الشبكة
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // افترض أن البيانات صحيحة
        setIsAuthorized(true);
        
    } catch (error) {
        alert("فشل تسجيل الدخول. تأكد من بياناتك.");
    } finally {
        setIsAuthenticating(false);
    }
  };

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
        alert('تم حفظ التعديلات بنجاح!');
        router.push(`/menus/${id}`);
      } else {
        alert('حدث خطأ أثناء الحفظ.');
      }
    } catch (err) {
      console.error(err);
    }
    setIsPublishing(false);
  };

  // 🚀 واجهة تسجيل الدخول الإجبارية (تظهر قبل تحميل بيانات المنيو)
  if (!isAuthorized) {
      return (
        <main dir={direction} className="flex flex-col min-h-screen bg-[#fdfbf7] font-sans">
             <NavBar t={t} lang={lang} setLang={setLang} />
             <div className="flex-1 flex items-center justify-center p-4">
                 <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-fade-in border border-[#eee9df]">
                    <h2 className="text-2xl font-black text-[#203c25] mb-2 text-center">تسجيل الدخول للتعديل</h2>
                    <p className="text-gray-600 text-center mb-6 text-sm font-medium">الرجاء إدخال بياناتك للوصول إلى لوحة تحكم المنيو</p>
                    
                    <div className="space-y-4">
                        <input 
                            type="text" 
                            placeholder="البريد الإلكتروني" 
                            value={authCredentials.email}
                            onChange={(e) => setAuthCredentials({...authCredentials, email: e.target.value})}
                            className="w-full p-4 rounded-xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold" 
                            dir="ltr" 
                        />
                        <input 
                            type="password" 
                            placeholder="كلمة المرور" 
                            value={authCredentials.password}
                            onChange={(e) => setAuthCredentials({...authCredentials, password: e.target.value})}
                            className="w-full p-4 rounded-xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold" 
                            dir="ltr" 
                        />
                        <div className="flex gap-3 mt-6">
                            <button 
                                onClick={handleLogin} 
                                disabled={isAuthenticating} 
                                className="flex-1 bg-[#203c25] text-white font-bold py-4 rounded-xl hover:bg-[#152718] transition-colors disabled:opacity-50"
                            >
                                {isAuthenticating ? 'جاري التحقق...' : 'دخول'}
                            </button>
                            <button 
                                onClick={() => router.push('/')} 
                                className="bg-[#f4f1ea] text-gray-900 font-bold py-4 px-6 rounded-xl hover:bg-[#eee9df] transition-colors"
                            >
                                إلغاء
                            </button>
                        </div>
                    </div>
                 </div>
             </div>
             <Footer t={t} />
        </main>
      );
  }

  // 🚀 بعد تسجيل الدخول بنجاح، يتم عرض صفحة التعديل الفعلية
  if (!menuData) return <div className="min-h-screen flex items-center justify-center bg-[#fdfbf7] font-bold text-[#203c25]">جاري تحميل المنيو الخاص بك... ⏳</div>;

  return (
    <main dir={direction} className="flex flex-col min-h-screen bg-[#fdfbf7] font-sans selection:bg-[#d8cbb8]">
      <NavBar t={t} lang={lang} setLang={setLang} />
      
      <div className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-8 mt-6 relative">
        <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-sm border border-[#eee9df]">
          <h1 className="text-xl sm:text-2xl font-black text-[#203c25] flex items-center gap-2">
            <span className="bg-[#f4f1ea] p-2 rounded-xl text-xl">✍️</span>
            {t.editMenuTitle}
          </h1>
          <button onClick={() => setShowPreview(!showPreview)} className="bg-[#203c25] text-white px-6 py-2 rounded-xl font-bold hover:bg-[#152718] transition-all flex items-center gap-2 shadow-md">
            {showPreview ? "✍️ تعديل البيانات" : "👁️ معاينة حية"}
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
              <BuilderForm data={menuData} setData={setMenuData} onPublish={handleUpdate} isPublishing={isPublishing} t={{...t, publishBtn: t.saveChangesBtn}} />
            </div>
          )}
        </div>
      </div>
      <Footer t={t} />
    </main>
  );
}