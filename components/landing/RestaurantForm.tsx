"use client";

export default function RestaurantForm({ t, info, setInfo, handleContinue, formRef }: any) {
  return (
    <div ref={formRef} className="w-full max-w-xl mx-auto px-4 mt-12 mb-20 relative z-10">
      <div className="bg-white p-6 sm:p-10 rounded-[2.5rem] shadow-2xl border border-[#eee9df]">
        <h2 className="text-3xl font-black text-black mb-2 text-center">{t.formTitle || "لنبدأ بتأسيس مطعمك"}</h2>
        <p className="text-gray-500 text-center mb-8 font-bold text-sm">خطوة واحدة بسيطة للبدء، وسنكمل الباقي لاحقاً.</p>
        
        <div className="space-y-5">
          {/* 1. اسم المطعم */}
          <div className="relative w-full">
            <span className="absolute top-1/2 -translate-y-[40%] start-4 text-red-500 font-black text-xl pointer-events-none">*</span>
            <input
              type="text"
              placeholder={t.namePlaceholder || "اسم المطعم"}
              value={info.restaurantName || ''}
              onChange={(e) => setInfo({ ...info, restaurantName: e.target.value })}
              // 🚀 إزالة dir="auto" وإضافة text-start
              className="w-full p-4 ps-8 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold placeholder-gray-500 text-start"
            />
          </div>

          {/* 2. نوع المطعم */}
          <div className="relative w-full">
            <input
              type="text"
              placeholder={t.restTypePlaceholder || "نوع المطعم (مثال: مقهى، إيطالي...)"}
              value={info.restaurantType || ''}
              onChange={(e) => setInfo({ ...info, restaurantType: e.target.value })}
              // 🚀 إزالة dir="auto" وإضافة text-start
              className="w-full p-4 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold placeholder-gray-500 text-start"
            />
          </div>

          {/* 3. لغة المنيو */}
          <div className="w-full">
            <label className="block text-sm font-bold text-gray-700 mb-2 px-1 text-start">{t.menuLangLabel || "لغة المنيو الأساسية"}</label>
            <select
              value={info.menuLanguage || 'ar'}
              onChange={(e) => setInfo({ ...info, menuLanguage: e.target.value })}
              className="w-full p-4 rounded-2xl bg-[#fdfbf7] border border-[#eee9df] focus:bg-white focus:border-[#203c25] outline-none transition-all text-black font-bold appearance-none cursor-pointer text-start"
            >
              <option value="ar">العربية (Arabic)</option>
              <option value="he">עברית (Hebrew)</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>

        <button onClick={handleContinue} className="w-full bg-[#203c25] hover:bg-[#152718] text-[#fdfbf7] font-black py-4 rounded-2xl text-xl shadow-lg transition-transform hover:scale-105 active:scale-95 mt-6">
          {t.formBtn}
        </button>
      </div>
    </div>
  );
}