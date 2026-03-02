"use client";

// المُنسق الذكي للأيام
const formatDaysHelper = (sortedIndices: number[], t: any) => {
  if (sortedIndices.length === 0) return '';
  if (sortedIndices.length === 7) return t.everyday;
  
  if (sortedIndices.length === 6) {
    const missing = [0,1,2,3,4,5,6].find(d => !sortedIndices.includes(d));
    return `${t.everyday} (${t.except} ${t.daysFull[missing!]})`;
  }
  
  let isContinuous = true;
  for (let i = 1; i < sortedIndices.length; i++) {
    if (sortedIndices[i] !== sortedIndices[i-1] + 1) {
      isContinuous = false; break;
    }
  }
  
  if (isContinuous && sortedIndices.length >= 3) {
    return `${t.daysFull[sortedIndices[0]]} - ${t.daysFull[sortedIndices[sortedIndices.length - 1]]}`;
  }
  
  return sortedIndices.map(d => t.daysFull[d]).join(t.comma || '، ');
};

// 🚀 توليد أوقات بقفزات 30 دقيقة فقط (00:00 إلى 23:30)
const timeOptions = Array.from({ length: 48 }, (_, i) => {
  const hour = Math.floor(i / 2).toString().padStart(2, '0');
  const minute = i % 2 === 0 ? '00' : '30';
  return `${hour}:${minute}`;
});

export default function SharedRestaurantFields({ data, updateField, handleFileUpload, uploadingLogo, t }: any) {
  
  const currentDays = Array.isArray(data.openingDaysIndices) ? data.openingDaysIndices : [];
  
  const toggleDay = (idx: number) => {
    let newDays = [...currentDays];
    if (newDays.includes(idx)) {
      newDays = newDays.filter(d => d !== idx);
    } else {
      newDays.push(idx);
    }
    newDays.sort((a, b) => a - b);
    
    const formattedString = formatDaysHelper(newDays, t);
    
    updateField('openingDaysIndices', newDays);
    updateField('openingDays', formattedString);
  };

  const [startHour = '', endHour = ''] = (data.openingHours || '').split('-');

  const updateHours = (type: 'start' | 'end', val: string) => {
    const newStart = type === 'start' ? val : startHour.trim();
    const newEnd = type === 'end' ? val : endHour.trim();
    
    if (!newStart && !newEnd) updateField('openingHours', '');
    else updateField('openingHours', `${newStart} - ${newEnd}`);
  };

  return (
    <div className="w-full space-y-6 flex flex-col items-center">
      
      {/* اللوجو */}
      <div className="w-24 h-24 relative rounded-full overflow-hidden bg-[#fdfbf7] border-2 border-dashed border-[#d8cbb8] hover:border-[#203c25] flex flex-col items-center justify-center transition-all mb-2 cursor-pointer shrink-0">
        <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'logo')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
        {uploadingLogo ? (
          <span className="text-xs text-[#203c25] font-bold animate-pulse">{t.logoUploading || 'جاري الرفع...'}</span>
        ) : data.logo ? (
          <img src={data.logo} alt="Logo" className="w-full h-full object-cover" />
        ) : (
          <div className="text-center">
            <span className="text-2xl block mb-1">🖼️</span>
            <span className="text-[10px] text-gray-400 font-bold">{t.logoBuilderLabel || 'ارفع شعار'}</span>
          </div>
        )}
      </div>

      <div className="w-full space-y-4">
        
        {/* 1. اسم المطعم */}
        <div className="relative w-full">
          <span className="absolute top-1/2 -translate-y-[40%] start-4 text-red-500 font-black text-xl pointer-events-none">*</span>
          <input 
            type="text" 
            placeholder={t.namePlaceholder || 'اسم المطعم (مطلوب)'} 
            value={data.restaurantName || ''} 
            onChange={(e) => updateField('restaurantName', e.target.value)} 
            className="w-full p-4 ps-8 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold placeholder-gray-500" 
            dir="auto"
          />
        </div>

        {/* 2. رقم الهاتف */}
        <div className="relative w-full">
          <span className="absolute top-1/2 -translate-y-[40%] start-4 text-red-500 font-black text-xl pointer-events-none">*</span>
          <input 
            type="text" 
            placeholder={t.phonePlaceholder || 'رقم الهاتف للطلبات (مطلوب)'} 
            value={data.phone || ''} 
            onChange={(e) => updateField('phone', e.target.value)} 
            className="w-full p-4 ps-8 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold placeholder-gray-500" 
            dir="auto"
          />
        </div>

        {/* 3. الموقع */}
        <div className="relative w-full">
           <input 
            type="text" 
            placeholder={t.locPlaceholder || 'العنوان (اختياري)'} 
            value={data.location || ''} 
            onChange={(e) => updateField('location', e.target.value)} 
            className="w-full p-4 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black placeholder-gray-500" 
            dir="auto"
          />
        </div>
      </div>
      
      {/* 4. صندوق أيام وساعات العمل */}
      <div className="w-full p-5 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] flex flex-col gap-6 shadow-inner text-start">
        <div>
          <label className="block text-sm font-bold text-gray-800 mb-3">{t.daysPlaceholder || 'أيام العمل (اختياري)'}</label>
          <div className="flex justify-between items-center gap-1 sm:gap-2">
            {t.daysFull?.map((dayName: string, idx: number) => {
              const isActive = currentDays.includes(idx);
              return (
                <button
                  key={idx}
                  type="button" 
                  onClick={(e) => {
                    e.preventDefault();
                    toggleDay(idx);
                  }}
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                    isActive ? 'bg-[#203c25] text-white shadow-md scale-110' : 'bg-white text-gray-400 border border-[#eee9df] hover:border-[#203c25] hover:text-[#203c25]'
                  }`}
                  title={dayName}
                >
                  {t.daysShort[idx]}
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="border-t border-[#eee9df] pt-5">
          <label className="block text-sm font-bold text-gray-800 mb-3">{t.hoursPlaceholder || 'ساعات العمل (اختياري)'}</label>
          <div className="flex items-center gap-4">
            
            {/* 🚀 الحل الأقوى: القائمة المنسدلة للوقت (من) */}
            <div className="flex-1 flex items-center bg-white border border-[#eee9df] rounded-xl overflow-hidden focus-within:border-[#203c25] transition-colors shadow-sm">
              <span className="bg-[#f4f1ea] px-3 py-3 text-sm font-bold text-[#203c25] border-[#eee9df] rtl:border-l ltr:border-r">{t.fromText}</span>
              <select 
                value={startHour.trim()} 
                onChange={(e) => updateHours('start', e.target.value)} 
                className="w-full p-2 outline-none text-center font-bold text-gray-800 bg-transparent cursor-pointer appearance-none" 
                dir="ltr"
              >
                <option value="">--:--</option>
                {timeOptions.map(time => (
                  <option key={`start-${time}`} value={time}>{time}</option>
                ))}
              </select>
            </div>
            
            {/* 🚀 الحل الأقوى: القائمة المنسدلة للوقت (إلى) */}
            <div className="flex-1 flex items-center bg-white border border-[#eee9df] rounded-xl overflow-hidden focus-within:border-[#203c25] transition-colors shadow-sm">
              <span className="bg-[#f4f1ea] px-3 py-3 text-sm font-bold text-[#203c25] border-[#eee9df] rtl:border-l ltr:border-r">{t.toText}</span>
              <select 
                value={endHour.trim()} 
                onChange={(e) => updateHours('end', e.target.value)} 
                className="w-full p-2 outline-none text-center font-bold text-gray-800 bg-transparent cursor-pointer appearance-none" 
                dir="ltr"
              >
                <option value="">--:--</option>
                {timeOptions.map(time => (
                  <option key={`end-${time}`} value={time}>{time}</option>
                ))}
              </select>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}