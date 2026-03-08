"use client";
import { useRouter } from 'next/navigation';

export default function AuthModal({ 
  isOpen, 
  onClose, 
  credentials, 
  setCredentials, 
  isPublishing, 
  handleGoToPayment, 
  publishedLink, 
  direction, 
  t 
}: any) {
  const router = useRouter();

  if (!isOpen) return null;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(publishedLink);
    alert('تم نسخ الرابط بنجاح!');
  };

  return (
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
              <button onClick={() => { onClose(); router.push('/'); }} className="bg-[#f4f1ea] text-gray-900 font-bold py-4 px-6 rounded-xl hover:bg-[#eee9df] transition-colors">{t.authCancelBtn || "إغلاق"}</button>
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
                  onClick={onClose} 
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
  );
}