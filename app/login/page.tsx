"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import NavBar from '@/components/landing/NavBar';
import Footer from '@/components/landing/Footer';
import { translations } from '@/lib/translations';

type Lang = 'ar' | 'he' | 'en';

export default function LoginPage() {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>('ar');
  const t = translations[lang];
  const direction = lang === 'en' ? 'ltr' : 'rtl';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (data.success) {
        router.push(`/edit/${data.menuId}`);
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("فشل الاتصال بالخادم، يرجى التأكد من تشغيل السيرفر");
    }
    setLoading(false);
  };

  return (
    <main dir={direction} className="flex flex-col min-h-screen bg-[#fdfbf7] font-sans selection:bg-[#d8cbb8]">
      <NavBar t={t} lang={lang} setLang={setLang} />
      
      <div className="flex-1 flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl shadow-[#d8cbb8]/20 border border-[#eee9df]">
          <h1 className="text-3xl font-black text-[#203c25] mb-2">{t.loginTitle} 🔐</h1>
          <p className="text-gray-900 mb-8 font-bold text-sm">{t.loginSub}</p>
          
          <div className="space-y-4">
            <input 
              type="text" 
              required
              placeholder="اسم المستخدم أو الإيميل"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 rounded-xl border border-[#203c25] bg-white focus:ring-2 focus:ring-[#203c25] outline-none text-left text-black font-bold placeholder:text-gray-600 placeholder:font-medium"
              dir="ltr"
            />
            <input 
              type="password" 
              required
              placeholder={t.passwordPlaceholder}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 rounded-xl border border-[#203c25] bg-white focus:ring-2 focus:ring-[#203c25] outline-none text-left text-black font-bold placeholder:text-gray-600 placeholder:font-medium"
              dir="ltr"
            />
            
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-[#203c25] text-white font-bold py-4 rounded-xl hover:bg-[#152718] transition-colors disabled:opacity-50 mt-4"
            >
              {loading ? t.loginLoading : t.loginBtn}
            </button>
          </div>
        </form>
      </div>

      <Footer t={t} />
    </main>
  );
}