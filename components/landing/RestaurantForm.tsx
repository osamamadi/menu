"use client";

export default function RestaurantForm({ t, info, setInfo, handleLogoUpload, uploadingLogo, handleContinue, formRef }: any) {
  return (
    <div ref={formRef} className="w-full max-w-2xl bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-xl shadow-[#d8cbb8]/20 border border-[#eee9df] my-20 mx-4">
      <h2 className="text-3xl font-black text-black mb-8 border-b border-[#eee9df] pb-6 flex items-center gap-3 text-start">
        <span className="bg-[#f4f1ea] text-[#203c25] p-2 rounded-xl text-xl">✨</span>
        {t.formTitle}
      </h2>
      
      <div className="space-y-6 flex flex-col items-center">
        
        <div className="w-32 h-32 relative rounded-full overflow-hidden bg-[#fdfbf7] border-2 border-dashed border-[#d8cbb8] hover:border-[#203c25] flex flex-col items-center justify-center transition-all mb-4 shadow-sm group">
          <input type="file" accept="image/*" onChange={handleLogoUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
          {uploadingLogo ? (
            <span className="text-sm text-[#203c25] font-bold animate-pulse">{t.logoUploading}</span>
          ) : info.logo ? (
            <img src={info.logo} alt="Logo" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          ) : (
            <div className="text-center">
              <span className="text-4xl block mb-2 opacity-80">🖼️</span>
              <span className="text-xs text-gray-500 font-bold">{t.logoLabel}</span>
            </div>
          )}
          
          {info.theme?.primary !== '#203c25' && info.logo && (
            <div className="absolute bottom-2 right-2 w-7 h-7 rounded-full border-[3px] border-white shadow-md z-30 pointer-events-none" style={{ backgroundColor: info.theme.primary }}></div>
          )}
        </div>

        {/* ضفنا text-start عشان يترتب صح بالعربي والانجليزي */}
        <input type="text" placeholder={t.namePlaceholder} value={info.restaurantName} onChange={(e) => setInfo({ ...info, restaurantName: e.target.value })} className="w-full p-4 sm:p-5 rounded-2xl border border-[#eee9df] text-black focus:border-[#203c25] focus:ring-1 focus:ring-[#203c25] outline-none text-lg bg-[#fdfbf7] font-bold transition-all placeholder:font-normal text-start" />
        <input type="text" placeholder={t.locPlaceholder} value={info.location} onChange={(e) => setInfo({ ...info, location: e.target.value })} className="w-full p-4 sm:p-5 rounded-2xl border border-[#eee9df] text-black focus:border-[#203c25] focus:ring-1 focus:ring-[#203c25] outline-none bg-[#fdfbf7] transition-all text-start" />
        
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <input type="text" placeholder={t.daysPlaceholder} value={info.openingDays} onChange={(e) => setInfo({ ...info, openingDays: e.target.value })} className="w-full sm:w-1/2 p-4 sm:p-5 rounded-2xl border border-[#eee9df] text-black focus:border-[#203c25] focus:ring-1 focus:ring-[#203c25] outline-none bg-[#fdfbf7] transition-all text-start" />
          <input type="text" placeholder={t.hoursPlaceholder} value={info.openingHours} onChange={(e) => setInfo({ ...info, openingHours: e.target.value })} className="w-full sm:w-1/2 p-4 sm:p-5 rounded-2xl border border-[#eee9df] text-black focus:border-[#203c25] focus:ring-1 focus:ring-[#203c25] outline-none bg-[#fdfbf7] transition-all text-start" dir="ltr" />
        </div>
        
        <input type="text" placeholder={t.phonePlaceholder} value={info.phone} onChange={(e) => setInfo({ ...info, phone: e.target.value })} className="w-full p-4 sm:p-5 rounded-2xl border border-[#eee9df] text-black focus:border-[#203c25] focus:ring-1 focus:ring-[#203c25] outline-none bg-[#fdfbf7] transition-all text-start" dir="ltr" />

        <button onClick={handleContinue} className="w-full bg-[#203c25] hover:bg-[#152718] text-[#fdfbf7] font-black py-5 px-8 rounded-2xl shadow-lg transition-transform hover:scale-[1.02] mt-8 text-xl">
          {t.formBtn}
        </button>
      </div>
    </div>
  );
}