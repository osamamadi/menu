"use client";

import { useState, useEffect, useRef } from "react";

// ==========================================
// 1. الدوال المساعدة (Helpers)
// ==========================================
const formatDaysHelper = (sortedIndices: number[], t: any) => {
  if (sortedIndices.length === 0) return '';
  if (sortedIndices.length === 7) return t.everyday;
  if (sortedIndices.length === 6) {
    const missing = [0, 1, 2, 3, 4, 5, 6].find(d => !sortedIndices.includes(d));
    return `${t.everyday} (${t.except} ${t.daysFull[missing!]})`;
  }
  let isContinuous = true;
  for (let i = 1; i < sortedIndices.length; i++) {
    if (sortedIndices[i] !== sortedIndices[i - 1] + 1) { isContinuous = false; break; }
  }
  if (isContinuous && sortedIndices.length >= 3) {
    return `${t.daysFull[sortedIndices[0]]} - ${t.daysFull[sortedIndices[sortedIndices.length - 1]]}`;
  }
  return sortedIndices.map(d => t.daysFull[d]).join(t.comma || '، ');
};

function detectLang(text: string): string {
  if (/[\u0590-\u05FF]/.test(text)) return 'he,en';
  if (/[\u0600-\u06FF]/.test(text)) return 'ar,en';
  return 'en,he,ar';
}

function buildNominatimUrl(query: string): string {
  const base = 'https://nominatim.openstreetmap.org/search?format=json&countrycodes=il&limit=6&addressdetails=1';
  const commaIdx = query.indexOf(',');
  if (commaIdx > 0) {
    const street = query.substring(0, commaIdx).trim();
    const city   = query.substring(commaIdx + 1).trim();
    if (street && city) return `${base}&street=${encodeURIComponent(street)}&city=${encodeURIComponent(city)}`;
  }
  return `${base}&q=${encodeURIComponent(query)}`;
}

function buildShortAddress(address: any): string {
  const parts: string[] = [];
  const city = address.city || address.town || address.village || address.municipality || address.suburb || '';
  if (city) parts.push(city);
  const road = address.road || address.street || address.pedestrian || '';
  const houseNumber = address.house_number || '';
  if (road && houseNumber) parts.push(`${road} ${houseNumber}`);
  else if (road) parts.push(road);
  return parts.join('، ');
}

function useNominatim(query: string) {
  const [results, setResults] = useState<{ short: string }[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (query.trim().length < 3) { setResults([]); return; }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const url = buildNominatimUrl(query);
        const res = await fetch(url, { headers: { 'Accept-Language': detectLang(query) } });
        const data = await res.json();
        const mapped = data.map((item: any) => ({ short: buildShortAddress(item.address) })).filter((i: any) => i.short.trim() !== '');
        const unique = mapped.filter((item: any, idx: number, arr: any[]) => arr.findIndex(x => x.short === item.short) === idx);
        setResults(unique);
      } catch { setResults([]); }
    }, 400);
  }, [query]);
  return results;
}

function countDigits(val: string): number {
  return (val.match(/\d/g) || []).length;
}

const fullHoursOptions = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`);

// ==========================================
// 2. المكونات الفرعية (Sub-Components)
// ==========================================

function LocationAutocomplete({ value, onChange, placeholder }: any) {
  const [inputVal, setInputVal] = useState(value);
  const [open, setOpen] = useState(false);
  const results = useNominatim(inputVal);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => { if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => { setInputVal(value); }, [value]);

  return (
    <div ref={wrapperRef} className="relative w-full">
      <span className="absolute top-1/2 -translate-y-[40%] start-4 text-red-500 font-black text-xl pointer-events-none z-10">*</span>
      <input
        type="text" placeholder={placeholder} value={inputVal}
        onChange={(e) => { setInputVal(e.target.value); onChange(e.target.value); setOpen(true); }}
        onFocus={() => results.length > 0 && setOpen(true)}
        className="w-full p-4 ps-8 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold placeholder-gray-500" dir="auto" autoComplete="off"
      />
      {open && results.length > 0 && (
        <ul className="absolute z-50 w-full mt-1 bg-white border border-[#eee9df] rounded-2xl shadow-lg overflow-hidden">
          {results.map((r, i) => (
            <li key={i} onMouseDown={() => { setInputVal(r.short); onChange(r.short); setOpen(false); }} className="px-4 py-3 text-sm text-gray-700 hover:bg-[#f4f1ea] cursor-pointer border-b border-[#f4f1ea] last:border-0 transition-colors font-bold" dir="auto">📍 {r.short}</li>
          ))}
          <li className="px-4 py-1 text-[10px] text-gray-300 text-end bg-[#fdfbf7]">© OpenStreetMap</li>
        </ul>
      )}
    </div>
  );
}

function LogoUploader({ data, handleFileUpload, uploadingLogo, t }: any) {
  return (
    <div className="w-24 h-24 relative rounded-full overflow-hidden bg-[#fdfbf7] border-2 border-dashed border-[#d8cbb8] hover:border-[#203c25] flex flex-col items-center justify-center transition-all mb-2 cursor-pointer shrink-0">
      <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'logo')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
      {uploadingLogo ? (
        <span className="text-xs text-[#203c25] font-bold animate-pulse">{t.logoUploading || 'جاري الرفع...'}</span>
      ) : data.logo ? (
        <img src={data.logo} alt="Logo" className="w-full h-full object-cover" />
      ) : (
        <div className="text-center">
          <span className="text-2xl block mb-1">🖼️</span>
          <span className="text-[10px] text-gray-400 font-bold">{t.uploadLogoLabel || t.logoLabel || 'اللوجو'}</span>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 3. المكون الرئيسي (Main Component)
// ==========================================
export default function SharedRestaurantFields({ data, updateField, handleFileUpload, uploadingLogo, t }: any) {
  
  const currentLang = t.formTitle === 'Basic Restaurant Details' ? 'en' : t.formTitle === 'פרטי מסעדה בסיסיים' ? 'he' : 'ar';
  
  const currentDays = Array.isArray(data.openingDaysIndices) ? data.openingDaysIndices : [];
  const isHomeBusiness = data.isHomeBusiness || false;
  const [phoneError, setPhoneError] = useState(false);

  // --- دوال الأيام ---
  const toggleDay = (idx: number) => {
    let newDays = [...currentDays];
    if (newDays.includes(idx)) newDays = newDays.filter(d => d !== idx);
    else newDays.push(idx);
    newDays.sort((a, b) => a - b);
    updateField('openingDaysIndices', newDays);
    updateField('openingDays', formatDaysHelper(newDays, t));
  };

  const toggleAllDays = () => {
    if (currentDays.length === 7) {
      updateField('openingDaysIndices', []); updateField('openingDays', '');
    } else {
      updateField('openingDaysIndices', [0, 1, 2, 3, 4, 5, 6]);
      updateField('openingDays', formatDaysHelper([0, 1, 2, 3, 4, 5, 6], t));
    }
  };

  // --- دوال الساعات ---
  const parts = (data.openingHours || '').split('-');
  const startHour = parts[0]?.trim() || '';
  const endHour = parts[1]?.trim() || '';

  const availableEndHours = (() => {
    if (!startHour) return fullHoursOptions;
    const sIdx = fullHoursOptions.indexOf(startHour);
    if (sIdx === -1) return fullHoursOptions;
    const options = fullHoursOptions.slice(sIdx + 1);
    if (sIdx >= 4) options.push(...fullHoursOptions.slice(0, 6)); 
    return [...new Set(options)];
  })();

  const updateHours = (type: 'start' | 'end', val: string) => {
    let newStart = type === 'start' ? val : startHour;
    let newEnd   = type === 'end'   ? val : endHour;

    if (type === 'start' && newEnd) {
       const sIdx = fullHoursOptions.indexOf(newStart);
       const eIdx = fullHoursOptions.indexOf(newEnd);
       if (eIdx <= sIdx && !(sIdx >= 4 && eIdx <= 5)) newEnd = '';
    }
    if (!newStart && !newEnd) updateField('openingHours', '');
    else updateField('openingHours', `${newStart} - ${newEnd}`);
  };

  const quickHours = [
    { label: "08:00 - 22:00", valueStart: "08:00", valueEnd: "22:00" },
    { label: "10:00 - 23:00", valueStart: "10:00", valueEnd: "23:00" },
    { label: "12:00 - 00:00", valueStart: "12:00", valueEnd: "00:00" },
    { label: currentLang === 'he' ? "24 שעות" : currentLang === 'en' ? "24/7" : "مفتوح 24 ساعة", valueStart: "00:00", valueEnd: "23:00" }
  ];

  // --- دوال المتفرقات ---
  const handleHomeBusinessToggle = () => {
    const next = !isHomeBusiness;
    updateField('isHomeBusiness', next);
    // 🚀 تحديث العنوان تلقائياً بناءً على الخيار
    if (next) {
      const homeText = currentLang === 'he' ? 'עסק ביתי' : currentLang === 'en' ? 'Home Business' : 'عمل منزلي';
      updateField('location', homeText);
    } else {
      updateField('location', '');
    }
  };

  const handlePhoneChange = (val: string) => {
    updateField('phone', val);
    if (phoneError && countDigits(val) === 10) setPhoneError(false);
  };

  const nextDayLabel = currentLang === 'he' ? '(מחר)' : currentLang === 'en' ? '(Next day)' : '(اليوم التالي)';

  return (
    <div className="w-full space-y-6 flex flex-col items-center">
      <LogoUploader data={data} handleFileUpload={handleFileUpload} uploadingLogo={uploadingLogo} t={t} />

      <div className="w-full space-y-4">
        {/* اسم المطعم */}
        <div className="relative w-full">
          <span className="absolute top-1/2 -translate-y-[40%] start-4 text-red-500 font-black text-xl pointer-events-none">*</span>
          <input
            type="text" placeholder={t.namePlaceholder || 'اسم المطعم (مطلوب)'}
            value={data.restaurantName || ''} onChange={(e) => updateField('restaurantName', e.target.value)}
            className="w-full p-4 ps-8 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold placeholder-gray-500" dir="auto"
          />
        </div>

        {/* رقم الهاتف */}
        <div className="relative w-full flex flex-col gap-1">
          <div className="relative w-full">
            <span className="absolute top-1/2 -translate-y-[40%] start-4 text-red-500 font-black text-xl pointer-events-none">*</span>
            <input
              type="tel" placeholder={t.phonePlaceholder || 'رقم الهاتف'}
              value={data.phone || ''} onChange={(e) => handlePhoneChange(e.target.value)}
              onBlur={() => setPhoneError(data.phone && countDigits(data.phone) !== 10)}
              className={`w-full p-4 ps-8 rounded-2xl bg-[#fdfbf7] border transition-all outline-none text-black font-bold placeholder-gray-500 ${phoneError ? 'border-red-400 bg-red-50' : 'border-[#eee9df] focus:bg-white focus:border-[#203c25]'}`} dir="auto"
            />
          </div>
          {phoneError && <span className="text-xs text-red-500 font-bold ps-2 animate-pulse">{t.phoneErrorExactly || '⚠️ رقم الهاتف يجب أن يتكون من 10 أرقام بالضبط'}</span>}
        </div>

        {/* عمل من البيت */}
        {/* عمل من البيت */}
        <button type="button" onClick={handleHomeBusinessToggle} className={`w-full p-4 rounded-2xl border flex items-center justify-between transition-all duration-300 ${isHomeBusiness ? 'bg-[#203c25] border-[#203c25] text-white' : 'bg-[#fdfbf7] border-[#eee9df] text-gray-500 hover:border-[#203c25] hover:text-[#203c25]'}`}>
          <span className="font-bold text-sm">
            {/* 🚀 التعديل هنا: فحص اللغة الحالية لتغيير النص تلقائياً */}
            {t.homeBusinessLabel || (currentLang === 'he' ? '🏠 עסק ביתי (ללא כתובת ספציפית)' : currentLang === 'en' ? '🏠 Home Business (No specific address)' : '🏠 عمل من البيت (بدون عنوان محدد)')}
          </span>
          <span className={`w-10 h-6 rounded-full flex items-center transition-all duration-300 px-1 ${isHomeBusiness ? 'bg-white/30 justify-end' : 'bg-gray-200 justify-start'}`}>
            <span className={`w-4 h-4 rounded-full ${isHomeBusiness ? 'bg-white' : 'bg-white shadow'}`} />
          </span>
        </button>

        {/* الموقع */}
        {!isHomeBusiness && (
          <LocationAutocomplete value={data.location || ''} onChange={(val: string) => updateField('location', val)} placeholder={t.locPlaceholder || 'الموقع'} />
        )}
      </div>

      {/* قسم الساعات والأيام */}
      <div className="w-full p-5 sm:p-6 rounded-[2rem] bg-[#fdfbf7] border border-[#eee9df] flex flex-col gap-6 shadow-sm text-start">
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="text-sm font-black text-[#203c25]">{t.daysPlaceholder || 'أيام العمل'}</label>
            <button type="button" onClick={toggleAllDays} className="text-xs font-bold text-[#203c25] bg-[#e6f4ea] px-3 py-1 rounded-full hover:bg-[#d4edd9] transition-colors">
              {currentDays.length === 7 ? (currentLang === 'he' ? 'נקה הכל' : currentLang === 'en' ? 'Clear All' : 'إلغاء الكل') : (currentLang === 'he' ? 'בחר הכל' : currentLang === 'en' ? 'Select All' : 'تحديد الكل')}
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {t.daysFull?.map((dayName: string, idx: number) => (
              <button key={idx} type="button" onClick={(e) => { e.preventDefault(); toggleDay(idx); }} className={`flex-1 min-w-[30%] py-2 px-1 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 border ${currentDays.includes(idx) ? 'bg-[#203c25] text-white border-[#203c25] shadow-md' : 'bg-white text-gray-600 border-[#eee9df] hover:border-[#203c25] hover:text-[#203c25]'}`}>{dayName}</button>
            ))}
          </div>
        </div>

        <div className="border-t border-[#eee9df] pt-6">
          <label className="block text-sm font-black text-[#203c25] mb-3">{t.hoursPlaceholder || 'ساعات العمل'}</label>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-1 flex items-center bg-white border border-[#eee9df] rounded-xl overflow-hidden focus-within:border-[#203c25] transition-colors shadow-sm">
              <span className="bg-[#f4f1ea] px-3 py-3 text-sm font-bold text-[#203c25] border-[#eee9df] rtl:border-l ltr:border-r">{t.fromText || 'من'}</span>
              <select value={startHour} onChange={(e) => updateHours('start', e.target.value)} className="w-full p-2 outline-none text-center font-bold text-gray-800 bg-transparent cursor-pointer appearance-none" dir="ltr">
                <option value="" disabled>--:--</option>
                {fullHoursOptions.map(time => <option key={`start-${time}`} value={time}>{time}</option>)}
              </select>
            </div>
            <div className="flex-1 flex items-center bg-white border border-[#eee9df] rounded-xl overflow-hidden focus-within:border-[#203c25] transition-colors shadow-sm">
              <span className="bg-[#f4f1ea] px-3 py-3 text-sm font-bold text-[#203c25] border-[#eee9df] rtl:border-l ltr:border-r">{t.toText || 'إلى'}</span>
              <select value={endHour} onChange={(e) => updateHours('end', e.target.value)} className="w-full p-2 outline-none text-center font-bold text-gray-800 bg-transparent cursor-pointer appearance-none" dir="ltr" disabled={!startHour}>
                <option value="" disabled>--:--</option>
                {availableEndHours.map(time => {
                   const sIdx = fullHoursOptions.indexOf(startHour);
                   const isNextDay = sIdx !== -1 && fullHoursOptions.indexOf(time) < sIdx;
                   return <option key={`end-${time}`} value={time}>{time} {isNextDay ? nextDayLabel : ''}</option>;
                })}
              </select>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {quickHours.map((item, i) => (
              <button key={i} type="button" onClick={() => { updateField('openingHours', `${item.valueStart} - ${item.valueEnd}`); }} className="bg-[#f4f1ea] hover:bg-[#d8cbb8] text-[#203c25] font-bold text-xs sm:text-sm px-4 py-2 rounded-xl transition-colors border border-transparent hover:border-[#203c25]" dir="ltr">{item.label}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}