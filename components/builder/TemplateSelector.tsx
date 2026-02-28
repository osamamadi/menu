"use client";

export default function TemplateSelector({ template, updateField, t }: any) {
  return (
    <div className="bg-white py-5 rounded-[2rem] shadow-sm border border-[#eee9df] relative overflow-hidden">
      <h2 className="font-bold text-lg text-gray-800 mb-4 px-5 flex items-center gap-2">
        <span className="bg-[#f4f1ea] text-[#203c25] p-2 rounded-xl text-lg">🎨</span>
        {t.templatesTitle}
      </h2>
      
      <div className="flex gap-5 overflow-x-auto custom-scrollbar px-5 pb-4 snap-x">
        <div onClick={() => updateField('template', 'classic')} className="flex flex-col items-center cursor-pointer snap-center shrink-0 w-[150px] group">
          <div className={`w-full aspect-[9/16] rounded-3xl border-[5px] p-2 relative transition-all duration-300 ${template === 'classic' ? 'border-[#203c25] bg-[#f4f1ea] shadow-md' : 'border-[#eee9df] bg-[#fdfbf7] group-hover:border-[#d8cbb8]'}`}>
            <div className="flex flex-col gap-1.5 h-full opacity-70">
              <div className="w-6 h-6 bg-[#d8cbb8] rounded-full mx-auto mt-1"></div>
              <div className="w-14 h-2 bg-[#d8cbb8] rounded-full mx-auto mb-1"></div>
              <div className="flex justify-center gap-1 mb-1"><div className="w-8 h-2.5 bg-[#203c25] rounded-full"></div><div className="w-8 h-2.5 bg-[#d8cbb8] rounded-full"></div></div>
              <div className="grid grid-cols-2 gap-1.5"><div className="bg-[#d8cbb8] aspect-square rounded-lg"></div><div className="bg-[#d8cbb8] aspect-square rounded-lg"></div></div>
            </div>
            {template === 'classic' && <div className="absolute top-2 right-2 bg-[#203c25] text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold shadow-sm">✓</div>}
          </div>
          <span className={`text-sm font-black mt-3 mb-1 ${template === 'classic' ? 'text-[#203c25]' : 'text-gray-800'}`}>{t.tplClassic}</span>
        </div>

        <div onClick={() => updateField('template', 'accordion')} className="flex flex-col items-center cursor-pointer snap-center shrink-0 w-[150px] group">
          <div className={`w-full aspect-[9/16] rounded-3xl border-[5px] p-2 relative transition-all duration-300 ${template === 'accordion' ? 'border-[#203c25] bg-[#f4f1ea] shadow-md' : 'border-[#eee9df] bg-[#fdfbf7] group-hover:border-[#d8cbb8]'}`}>
            <div className="flex flex-col gap-1.5 h-full opacity-70">
              <div className="w-6 h-6 bg-[#d8cbb8] rounded-full mx-auto mt-1"></div>
              <div className="w-14 h-2 bg-[#d8cbb8] rounded-full mx-auto mb-2"></div>
              <div className="w-full h-5 bg-[#d8cbb8] rounded-md"></div>
              <div className="w-full h-12 bg-[#eee9df] border border-[#d8cbb8] rounded-md flex flex-col justify-center px-2 gap-1.5"><div className="w-12 h-1.5 bg-[#203c25] rounded-full"></div><div className="w-16 h-1.5 bg-[#8b998d] rounded-full"></div></div>
            </div>
            {template === 'accordion' && <div className="absolute top-2 right-2 bg-[#203c25] text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold shadow-sm">✓</div>}
          </div>
          <span className={`text-sm font-black mt-3 mb-1 ${template === 'accordion' ? 'text-[#203c25]' : 'text-gray-800'}`}>{t.tplAccordion}</span>
        </div>

        <div onClick={() => updateField('template', 'story')} className="flex flex-col items-center cursor-pointer snap-center shrink-0 w-[150px] group">
          <div className={`w-full aspect-[9/16] rounded-3xl border-[5px] p-1 relative transition-all duration-300 ${template === 'story' ? 'border-[#203c25] bg-[#f4f1ea] shadow-md' : 'border-[#eee9df] bg-[#fdfbf7] group-hover:border-[#d8cbb8]'}`}>
            <div className="w-full h-full bg-[#d8cbb8] rounded-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-800/80 to-transparent"></div>
              <div className="absolute bottom-3 left-2 right-2 flex flex-col gap-1"><div className="w-14 h-2.5 bg-white rounded-full"></div></div>
            </div>
            {template === 'story' && <div className="absolute top-2 right-2 bg-[#203c25] text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold shadow-sm">✓</div>}
          </div>
          <span className={`text-sm font-black mt-3 mb-1 ${template === 'story' ? 'text-[#203c25]' : 'text-gray-800'}`}>{t.tplStory}</span>
        </div>
      </div>
    </div>
  );
}