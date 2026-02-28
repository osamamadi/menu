"use client";

export default function MenuEditor({ data, updateField, addCategory, removeCategory, addItem, removeItem, handleFileUpload, uploadingImage, t }: any) {
  return (
    <div className="space-y-8">
      {data.categories.map((cat: any, cIdx: number) => (
        <div key={cIdx} className="bg-white p-3 sm:p-5 rounded-[2rem] shadow-sm border border-[#eee9df] relative">
          <div className="flex items-center mb-6 px-2 pt-2">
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
                      <span className="text-xs text-[#203c25] font-bold animate-pulse">{t.logoUploading}</span>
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