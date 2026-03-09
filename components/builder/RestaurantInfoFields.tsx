"use client";

import { useState } from "react";

export function countDigits(val: string): number {
  return (val.match(/\d/g) || []).length;
}

export default function RestaurantInfoFields({ data, updateField, t }: any) {
  const isHomeBusiness = data.isHomeBusiness || false;
  const [phoneError, setPhoneError] = useState(false);

  const handleHomeBusinessToggle = () => {
    const next = !isHomeBusiness;
    updateField('isHomeBusiness', next);
    if (next) {
      updateField('city', '');
      updateField('address', '');
    }
  };

  const handlePhoneChange = (val: string) => {
    updateField('phone', val);
    if (phoneError && countDigits(val) === 10) setPhoneError(false);
  };

  const updateSocial = (network: string, val: string) => {
    updateField('socials', { ...(data.socials || {}), [network]: val });
  };

  return (
    <div className="w-full space-y-6">
      {/* رقم الهاتف */}
      <div className="relative w-full flex flex-col gap-1">
        <div className="relative w-full">
          <span className="absolute top-1/2 -translate-y-[40%] start-4 text-red-500 font-black text-xl pointer-events-none">*</span>
          <input
            type="tel" 
            placeholder={t.phonePlaceholder || 'رقم الهاتف'}
            value={data.phone || ''} 
            onChange={(e) => handlePhoneChange(e.target.value)}
            onBlur={() => setPhoneError(data.phone && countDigits(data.phone) !== 10)}
            // 🚀 تثبيت اتجاه النص الصحيح للأرقام
            className={`w-full p-4 rtl:pr-8 ltr:pl-8 rounded-2xl bg-[#fdfbf7] border transition-all outline-none text-black font-bold placeholder-gray-500 rtl:text-right ltr:text-left ${phoneError ? 'border-red-400 bg-red-50' : 'border-[#eee9df] focus:bg-white focus:border-[#203c25]'}`} 
            dir="ltr"
          />
        </div>
        {phoneError && <span className="text-xs text-red-500 font-bold ps-2 animate-pulse">{t.trustSection?.phoneErrorExactly || '⚠️ رقم الهاتف يجب أن يتكون من 10 أرقام بالضبط'}</span>}
      </div>

      {/* عمل من البيت والموقع */}
      <div className="flex flex-col gap-3 z-20 relative">
        <button type="button" onClick={handleHomeBusinessToggle} className={`w-full p-4 rounded-2xl border flex items-center justify-between transition-all duration-300 ${isHomeBusiness ? 'bg-[#203c25] border-[#203c25] text-white' : 'bg-[#fdfbf7] border-[#eee9df] text-gray-500 hover:border-[#203c25] hover:text-[#203c25]'}`}>
          <span className="font-bold text-sm">{t.trustSection?.homeBusinessLabel || '🏠 עסק ביתי / عمل من البيت'}</span>
          <span className={`w-10 h-6 rounded-full flex items-center transition-all duration-300 px-1 ${isHomeBusiness ? 'bg-white/30 justify-end' : 'bg-gray-200 justify-start'}`}><span className={`w-4 h-4 rounded-full ${isHomeBusiness ? 'bg-white' : 'bg-white shadow'}`} /></span>
        </button>
        
        {!isHomeBusiness && (
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-[1]">
              <span className="absolute top-1/2 -translate-y-[40%] start-4 text-red-500 font-black text-xl pointer-events-none">*</span>
              <input
                type="text" 
                placeholder={t.cityPlaceholder || 'المدينة (مثال: עכו)'} 
                value={data.city || ''} 
                onChange={(e) => updateField('city', e.target.value)}
                // 🚀 إزالة dir="auto" وإضافة text-start
                className="w-full p-4 ps-8 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold placeholder-gray-500 text-start" 
              />
            </div>
            <div className="relative flex-[2]">
              <span className="absolute top-1/2 -translate-y-[40%] start-4 text-red-500 font-black text-xl pointer-events-none">*</span>
              <input
                type="text" 
                placeholder={t.addressPlaceholder || 'الشارع ورقم المبنى (مثال: אנילביץ 9)'} 
                value={data.address || ''} 
                onChange={(e) => updateField('address', e.target.value)}
                // 🚀 إزالة dir="auto" وإضافة text-start
                className="w-full p-4 ps-8 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold placeholder-gray-500 text-start" 
              />
            </div>
          </div>
        )}
      </div>

      {/* وصف قصير للمطعم */}
      <div className="relative w-full">
        <textarea
          placeholder={t.shortDescPlaceholder || 'وصف قصير يجذب الزبائن...'}
          value={data.shortDescription || ''}
          onChange={(e) => updateField('shortDescription', e.target.value)}
          rows={2}
          // 🚀 إزالة dir="auto" وإضافة text-start
          className="w-full p-4 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold placeholder-gray-400 resize-none custom-scrollbar text-start" 
        />
      </div>

      {/* قسم روابط السوشيال ميديا والتوصيل */}
      <div className="w-full p-5 sm:p-6 rounded-[2rem] bg-white border border-[#eee9df] shadow-sm text-start space-y-4">
        <label className="block text-sm font-black text-[#203c25] mb-2">{t.socialLinksLabel || 'روابط التواصل والتوصيل'}</label>
        
        <div className="flex items-center bg-[#fdfbf7] border border-[#eee9df] rounded-xl overflow-hidden focus-within:border-[#203c25] transition-colors">
          <span className="px-4 text-xl">🛵</span>
          {/* 🚀 الروابط دائماً ltr ولكن محاذاتها تتغير بناءً على اللغة rtl:text-right ltr:text-left */}
          <input type="url" placeholder={t.haatLink || 'رابط HAAT'} value={data.socials?.haat || ''} onChange={(e) => updateSocial('haat', e.target.value)} className="w-full p-3 bg-transparent outline-none font-bold text-gray-800 placeholder-gray-400 rtl:text-right ltr:text-left" dir="ltr"/>
        </div>
        
        <div className="flex items-center bg-[#fdfbf7] border border-[#eee9df] rounded-xl overflow-hidden focus-within:border-[#203c25] transition-colors">
          <span className="px-4 text-xl">💬</span>
          <input type="tel" placeholder={t.socialWhatsapp || 'WhatsApp'} value={data.socials?.whatsapp || ''} onChange={(e) => updateSocial('whatsapp', e.target.value)} className="w-full p-3 bg-transparent outline-none font-bold text-gray-800 placeholder-gray-400 rtl:text-right ltr:text-left" dir="ltr"/>
        </div>
        
        <div className="flex items-center bg-[#fdfbf7] border border-[#eee9df] rounded-xl overflow-hidden focus-within:border-[#203c25] transition-colors">
          <span className="px-4 text-xl">📸</span>
          <input type="url" placeholder={t.socialInsta || 'Instagram'} value={data.socials?.insta || ''} onChange={(e) => updateSocial('insta', e.target.value)} className="w-full p-3 bg-transparent outline-none font-bold text-gray-800 placeholder-gray-400 rtl:text-right ltr:text-left" dir="ltr"/>
        </div>
      </div>
    </div>
  );
}