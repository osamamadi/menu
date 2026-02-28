"use client";

export default function RestaurantSettings({ data, updateField, handleFileUpload, uploadingLogo, t }: any) {
  return (
    <details className="bg-white p-5 rounded-3xl shadow-sm border border-[#eee9df] group transition-all">
      <summary className="font-bold text-lg text-gray-800 cursor-pointer outline-none flex justify-between items-center list-none">
        <div className="flex items-center gap-3">
          <span className="bg-[#f4f1ea] text-[#203c25] p-2 rounded-xl text-xl">⚙️</span>
          {t.settingsTitle}
        </div>
        <span className="text-gray-400 group-open:rotate-180 transition-transform text-xl">▼</span>
      </summary>
      
      <div className="pt-6 space-y-4 mt-2 border-t border-[#eee9df] flex flex-col items-center">
        <div className="w-24 h-24 relative rounded-full overflow-hidden bg-[#fdfbf7] border-2 border-dashed border-[#d8cbb8] hover:border-[#203c25] flex flex-col items-center justify-center transition-all mb-4">
          <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'logo')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
          {uploadingLogo ? (
            <span className="text-xs text-[#203c25] font-bold animate-pulse">{t.logoUploading}</span>
          ) : data.logo ? (
            <img src={data.logo} alt="Logo" className="w-full h-full object-cover" />
          ) : (
            <div className="text-center">
              <span className="text-2xl block mb-1">🖼️</span>
              <span className="text-[10px] text-gray-400 font-bold">{t.logoBuilderLabel}</span>
            </div>
          )}
          {data.theme?.primary && data.logo && (
            <div className="absolute bottom-1 right-1 w-6 h-6 rounded-full border-2 border-white shadow-md z-30 pointer-events-none" style={{ backgroundColor: data.theme.primary }} title="Color"></div>
          )}
        </div>

        <input type="text" placeholder={t.namePlaceholder} value={data.restaurantName} onChange={(e) => updateField('restaurantName', e.target.value)} className="w-full p-4 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold" />
        <input type="text" placeholder={t.locPlaceholder} value={data.location} onChange={(e) => updateField('location', e.target.value)} className="w-full p-4 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black" />
        <div className="flex gap-3 w-full flex-col sm:flex-row">
          <input type="text" placeholder={t.daysPlaceholder} value={data.openingDays} onChange={(e) => updateField('openingDays', e.target.value)} className="w-full sm:w-1/2 p-4 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black text-sm" />
          <input type="text" placeholder={t.hoursPlaceholder} value={data.openingHours} onChange={(e) => updateField('openingHours', e.target.value)} className="w-full sm:w-1/2 p-4 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black text-sm" dir="ltr" />
        </div>
        <input type="text" placeholder={t.phonePlaceholder} value={data.phone} onChange={(e) => updateField('phone', e.target.value)} className="w-full p-4 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black text-sm" dir="ltr" />
      </div>
    </details>
  );
}