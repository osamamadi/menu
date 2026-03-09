"use client";

export default function TemplateSelector({ template, updateField, t }: any) {
  return (
    // 🚀 أزلنا bg-white، border، shadow، والمسافات العلوية الزائدة
    <div className="w-full relative overflow-hidden">
      
      <div className="flex gap-4 sm:gap-6 overflow-x-auto custom-scrollbar px-4 sm:px-6 pb-6 pt-2 snap-x justify-center">
        {/* 🚀 القالب الكلاسيكي */}
        <div onClick={() => updateField('template', 'classic')} className="flex flex-col items-center cursor-pointer snap-center shrink-0 w-[140px] sm:w-[150px] group">
          <div className={`w-full aspect-[9/16] rounded-3xl border-[4px] p-2 relative transition-all duration-300 ${template === 'classic' ? 'border-[#203c25] bg-[#f4f1ea] shadow-md scale-105' : 'border-[#eee9df] bg-[#fdfbf7] group-hover:border-[#d8cbb8]'}`}>
            <div className="flex flex-col gap-1.5 h-full opacity-70">
              <div className="w-6 h-6 bg-[#d8cbb8] rounded-full mx-auto mt-1"></div>
              <div className="w-14 h-2 bg-[#d8cbb8] rounded-full mx-auto mb-1"></div>
              <div className="flex justify-center gap-1 mb-1"><div className="w-8 h-2.5 bg-[#203c25] rounded-full"></div><div className="w-8 h-2.5 bg-[#d8cbb8] rounded-full"></div></div>
              <div className="grid grid-cols-2 gap-1.5"><div className="bg-[#d8cbb8] aspect-square rounded-lg"></div><div className="bg-[#d8cbb8] aspect-square rounded-lg"></div></div>
            </div>
            {template === 'classic' && <div className="absolute top-2 right-2 bg-[#203c25] text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold shadow-sm">✓</div>}
          </div>
          <span className={`text-sm font-black mt-4 mb-1 ${template === 'classic' ? 'text-[#203c25]' : 'text-gray-500 group-hover:text-gray-800'}`}>{t.tplClassic}</span>
        </div>

        {/* 🚀 القالب المنسدل (Accordion) */}
        <div onClick={() => updateField('template', 'accordion')} className="flex flex-col items-center cursor-pointer snap-center shrink-0 w-[140px] sm:w-[150px] group">
          <div className={`w-full aspect-[9/16] rounded-3xl border-[4px] p-2 relative transition-all duration-300 ${template === 'accordion' ? 'border-[#203c25] bg-[#f4f1ea] shadow-md scale-105' : 'border-[#eee9df] bg-[#fdfbf7] group-hover:border-[#d8cbb8]'}`}>
            <div className="flex flex-col gap-1.5 h-full opacity-70">
              <div className="w-6 h-6 bg-[#d8cbb8] rounded-full mx-auto mt-1"></div>
              <div className="w-14 h-2 bg-[#d8cbb8] rounded-full mx-auto mb-2"></div>
              <div className="w-full h-5 bg-[#d8cbb8] rounded-md"></div>
              <div className="w-full h-12 bg-[#eee9df] border border-[#d8cbb8] rounded-md flex flex-col justify-center px-2 gap-1.5"><div className="w-12 h-1.5 bg-[#203c25] rounded-full"></div><div className="w-16 h-1.5 bg-[#8b998d] rounded-full"></div></div>
            </div>
            {template === 'accordion' && <div className="absolute top-2 right-2 bg-[#203c25] text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold shadow-sm">✓</div>}
          </div>
          <span className={`text-sm font-black mt-4 mb-1 ${template === 'accordion' ? 'text-[#203c25]' : 'text-gray-500 group-hover:text-gray-800'}`}>{t.tplAccordion}</span>
        </div>

      </div>
    </div>
  );
}