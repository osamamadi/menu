"use client";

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

const fullHoursOptions = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`);

export default function RestaurantHoursFields({ data, updateField, t }: any) {
  const currentLang = t.formTitle === 'Basic Restaurant Details' ? 'en' : t.formTitle === 'פרטי מסעדה בסיסיים' ? 'he' : 'ar';
  const currentDays = Array.isArray(data.openingDaysIndices) ? data.openingDaysIndices : [];
  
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

  const nextDayLabel = currentLang === 'he' ? '(מחר)' : currentLang === 'en' ? '(Next day)' : '(اليوم التالي)';

  return (
    <div className="w-full bg-[#fdfbf7] border border-[#eee9df] p-5 sm:p-6 rounded-[2rem] shadow-sm text-start">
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

      <div className="border-t border-[#eee9df] pt-6 mt-6">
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
  );
}