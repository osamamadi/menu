"use client";

export default function MenuEditor({ data, updateField, addCategory, removeCategory, addItem, removeItem, handleFileUpload, uploadingImage, useAiAssistant, setUseAiAssistant, t }: any) {
  return (
    <div className="space-y-8">
      
      {/* 🚀 التعديل هون: لوحة تحكم المساعد الذكي (AI Toggle) */}
      <div className="bg-gradient-to-r from-[#203c25] to-[#1a301e] p-5 sm:p-6 rounded-[2rem] shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="text-3xl sm:text-4xl bg-white/10 p-3 rounded-2xl shrink-0">✨</div>
          <div>
            <h3 className="font-black text-lg sm:text-xl mb-1">المساعد الذكي (AI Writer)</h3>
            <p className="text-xs sm:text-sm text-[#d8cbb8] font-medium leading-relaxed">كتابة اسم ووصف الوجبة تلقائياً عند رفع الصورة</p>
          </div>
        </div>
        
        {/* زر الـ Toggle (يدعم LTR داخلياً لضمان الحركة السليمة للزر) */}
        <button 
          onClick={() => setUseAiAssistant(!useAiAssistant)}
          className={`relative w-20 h-10 rounded-full transition-colors duration-300 flex items-center px-1 shrink-0 cursor-pointer ${useAiAssistant ? 'bg-[#d8cbb8]' : 'bg-gray-500'}`}
          dir="ltr"
        >
          <div className={`w-8 h-8 bg-white rounded-full shadow-md transform transition-transform duration-300 flex items-center justify-center font-bold text-xs ${useAiAssistant ? 'translate-x-10 text-[#203c25]' : 'translate-x-0 text-gray-500'}`}>
            {useAiAssistant ? 'ON' : 'OFF'}
          </div>
        </button>
      </div>

      {/* باقي الأقسام زي ما هي */}
      {data.categories.map((cat: any, cIdx: number) => (
        <div key={cIdx} className="bg-white p-3 sm:p-5 rounded-[2rem] shadow-sm border border-[#eee9df] relative">
          <div className="flex items-center mb-6 px-2 pt-2 gap-2">
            <input type="text" placeholder={t.catNamePlaceholder} value={cat.title} onChange={(e) => { const newCats = [...data.categories]; newCats[cIdx].title = e.target.value; updateField('categories', newCats); }} className="w-full text-2xl font-black text-black bg-transparent border-b-2 border-transparent hover:border-[#eee9df] focus:border-[#203c25] outline-none pb-2 transition-all placeholder-[#d8cbb8]" />
            <button onClick={() => removeCategory(cIdx)} className="text-red-400 hover:text-red-600 p-2 text-xl">🗑️</button>
          </div>
          <div className="space-y-4 px-1 pb-2">
            {cat.items.map((item: any, iIdx: number) => (
              <div key={iIdx} className="bg-[#fdfbf7] p-4 rounded-2xl relative group border border-[#eee9df] hover:border-[#d8cbb8] transition-all">
                <button onClick={() => removeItem(cIdx, iIdx)} className="absolute top-3 left-3 text-gray-400 hover:text-red-500 opacity-80 z-10">✖</button>
                <div className="flex gap-4">
                  <div className="flex-1 space-y-3">
                    <input type="text" placeholder={t.itemNamePlaceholder} value={item.name} onChange={(e) => { const newCats = JSON.parse(JSON.stringify(data.categories)); newCats[cIdx].items[iIdx].name = e.target.value; updateField('categories', newCats); }} className="w-full bg-transparent text-lg font-bold text-black outline-none placeholder-[#bba585]" />
                    <input type="text" placeholder={t.itemDescPlaceholder} value={item.description} onChange={(e) => { const newCats = JSON.parse(JSON.stringify(data.categories)); newCats[cIdx].items[iIdx].description = e.target.value; updateField('categories', newCats); }} className="w-full bg-transparent text-sm text-gray-600 outline-none placeholder-[#d8cbb8]" />
                    <div className="flex items-center gap-2 bg-white w-32 px-3 py-2 rounded-xl border border-[#eee9df] focus-within:border-[#203c25]">
                      <span className="text-gray-500 font-bold">₪</span>
                      <input type="number" placeholder={t.pricePlaceholder} value={item.price === 0 ? '' : item.price} onChange={(e) => { const newCats = JSON.parse(JSON.stringify(data.categories)); newCats[cIdx].items[iIdx].price = e.target.value; updateField('categories', newCats); }} className="w-full bg-transparent text-black font-bold outline-none text-left" dir="ltr" />
                    </div>
                  </div>
                  <div className="w-24 h-24 shrink-0 relative rounded-2xl overflow-hidden bg-white border-2 border-dashed border-[#d8cbb8] hover:border-[#203c25] flex flex-col items-center justify-center transition-all">
                    <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'item', cIdx, iIdx)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
                    
                    {uploadingImage?.c === cIdx && uploadingImage?.i === iIdx ? (
                      <div className="flex flex-col items-center justify-center animate-pulse">
                        <span className="text-xl mb-1">{useAiAssistant ? '✨' : '⏳'}</span>
                        <span className="text-[10px] text-[#203c25] font-black text-center leading-tight">
                          {useAiAssistant ? 'جاري\nالتحليل' : 'جاري\nالرفع'}
                        </span>
                      </div>
                    ) : item.image ? (
                      <img src={item.image} alt="preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center"><span className="text-2xl block mb-1">📷</span></div>
                    )}

                  </div>
                </div>
              </div>
            ))}
            <button onClick={() => addItem(cIdx)} className="w-full mt-2 py-4 rounded-2xl border-2 border-dashed border-[#d8cbb8] text-gray-500 hover:bg-white hover:border-[#203c25] hover:text-[#203c25] transition-all flex items-center justify-center gap-2 font-bold shadow-sm">
              <span className="text-2xl leading-none">+</span> {t.addDishBtn}
            </button>
          </div>
        </div>
      ))}
      <button onClick={addCategory} className="w-full bg-[#f4f1ea] text-[#203c25] border-2 border-dashed border-[#d8cbb8] hover:bg-[#eee9df] rounded-[2rem] p-6 font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-sm">
        <span className="text-3xl leading-none">+</span> {t.addCatBtn}
      </button>
    </div>
  );
}