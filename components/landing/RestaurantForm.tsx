"use client";
import SharedRestaurantFields from '../SharedRestaurantFields';

export default function RestaurantForm({ t, info, setInfo, handleLogoUpload, uploadingLogo, handleContinue, formRef }: any) {
  
  const updateField = (field: string, value: any) => {
    setInfo((prev: any) => ({ ...prev, [field]: value }));
  };

  return (
    <div ref={formRef} className="w-full max-w-xl mx-auto px-4 mt-12 mb-20">
      <div className="bg-white p-6 sm:p-10 rounded-[2.5rem] shadow-xl border border-[#eee9df]">
        <h2 className="text-3xl font-black text-black mb-8 text-center">{t.formTitle}</h2>
        
        <SharedRestaurantFields 
          data={info} 
          updateField={updateField} 
          handleFileUpload={handleLogoUpload} 
          uploadingLogo={uploadingLogo} 
          t={t} 
        />
        
        {/* 🚀 مربع الخصوصية مع حل الإيرور (|| false) */}
        <label className="flex items-center gap-3 mt-6 mb-4 cursor-pointer group w-fit mx-auto">
          <div className="relative flex items-center justify-center">
            <input 
              type="checkbox" 
              checked={info.isPublic || false}
              onChange={(e) => setInfo({ ...info, isPublic: e.target.checked })}
              className="peer appearance-none w-5 h-5 border-2 border-[#203c25] rounded bg-white checked:bg-[#203c25] transition-colors cursor-pointer"
            />
            <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="text-sm font-bold text-gray-700 group-hover:text-[#203c25] transition-colors select-none text-left rtl:text-right">
            {t.privacyConsent}
          </span>
        </label>

        <button onClick={handleContinue} className="w-full bg-[#203c25] hover:bg-[#152718] text-[#fdfbf7] font-black py-4 rounded-2xl text-xl shadow-lg transition-transform hover:scale-105 active:scale-95 mt-4">
          {t.formBtn}
        </button>
      </div>
    </div>
  );
}