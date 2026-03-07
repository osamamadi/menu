"use client";
import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { translations } from '@/lib/translations';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/Footer';

type Lang = 'ar' | 'he' | 'en';

function SuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [lang, setLang] = useState<Lang | null>(null);
  const [direction, setDirection] = useState<'rtl'|'ltr'>('rtl');

  useEffect(() => {
    const savedLang = localStorage.getItem('appLang') as Lang;
    if (savedLang) {
      setLang(savedLang);
    } else {
      setLang('ar'); 
    }
  }, []);

  useEffect(() => {
    if (lang) {
      const dir = lang === 'en' ? 'ltr' : 'rtl';
      setDirection(dir);
      document.documentElement.dir = dir;
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const handleLangChange = (newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem('appLang', newLang);
  };

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [publishedLink, setPublishedLink] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  const t = lang ? translations[lang] : null;

  useEffect(() => {
    if (!t || !sessionId) return;

    const hasProcessed = sessionStorage.getItem('payment_processed');
    if (hasProcessed === sessionId) return;

    const processPaymentAndPublish = async () => {
      try {
        // 🚀 التعديل السحري هنا: القراءة من sessionStorage بدلاً من localStorage
        const pendingDataStr = sessionStorage.getItem('pendingMenuData');
        
        if (!pendingDataStr) {
          setStatus('error');
          // تغيير بسيط عشان ما تطبع نفس الكلمة مرتين
          setErrorMessage(t.errorDesc || "لم نتمكن من العثور على بيانات المنيو. قد تكون الجلسة انتهت.");
          return;
        }

        const { menuData, credentials } = JSON.parse(pendingDataStr);

        const res = await fetch('/api/menus/publish-and-register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user: credentials, menuData: menuData })
        });

        const data = await res.json();

        if (data.success) {
          // 🚀 التعديل هنا: تنظيف sessionStorage بعد النجاح
          sessionStorage.removeItem('pendingMenuData');
          sessionStorage.removeItem('menuDraftInfo');
          localStorage.removeItem('menuDraftInfo'); // احتياط في حال كان في بقايا قديمة
          
          sessionStorage.setItem('payment_processed', sessionId || 'done');
          
          const finalSlug = data.slug || data.menuId;
          setPublishedLink(`${window.location.origin}/menus/${finalSlug}`);
          setStatus('success');
        } else {
          setStatus('error');
          setErrorMessage(data.message || t.errorDesc || "حدث خطأ غير متوقع");
        }
      } catch (error) {
        console.error(error);
        setStatus('error');
        setErrorMessage(t.errorDesc || "فشل الاتصال بالخادم");
      }
    };

    processPaymentAndPublish();
  }, [sessionId, t]);

  const downloadQRCode = async () => {
    if (!publishedLink) return;
    setIsDownloading(true);
    try {
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(publishedLink)}`;
      const response = await fetch(qrApiUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Menu-QRCode.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
    } finally {
      setIsDownloading(false);
    }
  };

  if (!lang || !t) return (
    <div className="min-h-screen bg-[#fdfbf7] flex items-center justify-center font-black text-[#203c25] text-xl">
       ...
    </div>
  );

  return (
    <main dir={direction} className="flex flex-col min-h-screen bg-[#fdfbf7] font-sans selection:bg-[#d8cbb8]">
      <NavBar t={t} lang={lang} setLang={handleLangChange} />

      <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
        {status === 'loading' && (
          <div className="space-y-6 animate-pulse">
            <div className="w-20 h-20 border-4 border-[#203c25] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <h2 className="text-2xl font-black text-[#203c25]">{t.loadingText}</h2>
          </div>
        )}

        {status === 'success' && (
          <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl max-w-2xl w-full border border-[#eee9df] animate-fade-in my-10">
            <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center text-4xl mx-auto mb-4 shadow-lg shadow-green-200">✓</div>
            <h2 className="text-3xl font-black text-[#203c25] mb-2">{t.successTitle}</h2>
            <p className="text-gray-600 font-bold mb-6">{t.successDesc}</p>
            
            <div className="bg-[#fdfbf7] border-2 border-[#eee9df] rounded-3xl p-6 mb-8 flex flex-col items-center gap-4">
              <h3 className="font-black text-[#203c25] text-lg">{t.qrTitle}</h3>
              <p className="text-sm text-gray-500 font-bold -mt-2">{t.qrDesc}</p>
              
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(publishedLink)}`} 
                  alt="QR" 
                  className="w-40 h-40 object-contain"
                />
              </div>

              <button 
                onClick={downloadQRCode} 
                className="mt-2 bg-[#203c25] hover:bg-[#152718] text-white font-black py-3 px-8 rounded-xl transition-all shadow-md disabled:opacity-70"
                disabled={isDownloading}
              >
                {isDownloading ? '...' : t.downloadBtn}
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={publishedLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 bg-[#203c25] text-white font-black py-4 rounded-xl text-center hover:bg-[#152718] transition-colors shadow-lg"
              >
                {t.viewMenuBtn}
              </a>
              <Link 
                href="/login" 
                className="flex-1 bg-[#f4f1ea] text-[#203c25] font-black py-4 rounded-xl text-center hover:bg-[#eee9df] transition-colors"
              >
                {t.dashboardBtn}
              </Link>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="bg-red-50 p-8 md:p-12 rounded-[3rem] max-w-lg w-full text-center border-2 border-red-200 mt-6 mb-12 animate-fade-in">
            <div className="w-24 h-24 bg-red-500 text-white rounded-full flex items-center justify-center text-5xl mx-auto mb-6 shadow-lg shadow-red-200">!</div>
            <h2 className="text-2xl font-black text-red-700 mb-4">{t.errorTitle}</h2>
            <p className="text-red-600 font-bold mb-8">{errorMessage}</p>
            <Link href="/" className="bg-red-600 text-white font-black py-4 px-8 rounded-xl hover:bg-red-700 transition-colors inline-block">{t.backHomeBtn}</Link>
          </div>
        )}
      </div>
      <Footer t={t} />
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fdfbf7] flex items-center justify-center text-xl font-black italic">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}