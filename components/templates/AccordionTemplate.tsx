"use client";
import { useState } from 'react';

export default function AccordionTemplate({ menu, theme, setSelectedItem }: any) {
  const primaryColor = theme?.primary || '#203c25';
  const lightColor = theme?.light || '#f4f1ea';
  
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  // حالة لفتح وإغلاق بطاقة الوجبة
  const [activeItem, setActiveItem] = useState<any>(null);

  return (
    <div className="min-h-screen pb-16 font-sans" style={{ backgroundColor: lightColor }} dir="rtl">
      
      {/* الترويسة (Header) بتصميم احترافي */}
      <div className="pt-12 pb-10 px-4 sm:px-6 text-center bg-white shadow-md rounded-b-[3rem] relative z-10 border-b border-gray-100">
        
        {/* اللوجو */}
        <div className="inline-block relative mb-4">
          {menu?.logo ? (
            <img src={menu.logo} alt="Logo" className="w-32 h-32 mx-auto rounded-[2rem] object-cover shadow-md border-4 border-white" style={{ borderColor: lightColor }} />
          ) : (
            <div className="w-32 h-32 mx-auto rounded-[2rem] flex items-center justify-center text-5xl shadow-md border-4 border-white bg-gray-50" style={{ color: primaryColor, borderColor: lightColor }}>
              🍽️
            </div>
          )}
        </div>
        
        {/* اسم المطعم */}
        <h1 className="text-3xl font-black text-gray-900 mb-5 tracking-tight">{menu?.restaurantName || 'اسم المطعم'}</h1>

        {/* بطاقة تفاصيل المطعم الأنيقة */}
        {(menu?.location || menu?.openingDays || menu?.openingHours || menu?.phone) && (
          <div className="max-w-md w-full mx-auto bg-gray-50/50 border border-gray-100 rounded-3xl p-4 shadow-sm flex flex-col gap-3">
            {menu?.location && (
              <div className="flex items-center justify-center gap-1.5 text-gray-800 text-sm font-bold border-b border-gray-200/60 pb-3">
                <span className="text-lg" style={{ color: primaryColor }}>📍</span> {menu.location}
              </div>
            )}
            {(menu?.openingDays || menu?.openingHours) && (
              <div className="flex flex-wrap items-center justify-center gap-2 border-b border-gray-200/60 pb-3">
                <span className="text-gray-400 text-base">🕒</span>
                {menu?.openingDays && <span className="text-gray-700 text-sm font-bold">{menu.openingDays}</span>}
                {menu?.openingDays && menu?.openingHours && <span className="text-gray-300 text-sm">|</span>}
                {menu?.openingHours && (
                  <span dir="ltr" className="bg-white px-3 py-1 rounded-lg border border-gray-100 font-bold text-gray-800 text-sm shadow-sm">
                    {menu.openingHours}
                  </span>
                )}
              </div>
            )}
            {menu?.phone && (
              <div className="flex flex-row items-center justify-center gap-2.5 pt-1">
                <p className="font-bold text-xs text-gray-500">للتواصل والطلب:</p>
                <a href={`tel:${menu.phone}`} className="font-black text-xl hover:opacity-80 transition-opacity flex items-center gap-1.5" style={{ color: primaryColor }} dir="ltr">
                  <span className="text-xl">📞</span> {menu.phone}
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 🚀 محتوى الأقسام (Accordion) مع التعديل السحري للـ Background */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 mt-8 relative z-0 space-y-5">
        {menu?.categories?.map((category: any, index: number) => {
          const isOpen = openIndex === index;
          // 🚀 سحب صورة أول وجبة بالقسم
          const bgImage = category.items?.[0]?.image;

          return (
            <div key={index} className="bg-white rounded-[2rem] shadow-md overflow-hidden border border-gray-100">
              
              {/* زر القسم (الذي سيحتوي على الصورة الريكاع) */}
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="relative w-full flex justify-between items-center p-6 sm:px-8 transition-all duration-300 min-h-[120px] overflow-hidden"
              >
                {/* 🚀 إضافة الصورة كخلفية مع Overlay */}
                {bgImage ? (
                  <>
                    <img src={bgImage} alt={category.title} className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/50 hover:bg-black/40 transition-colors duration-300"></div>
                  </>
                ) : (
                  <div className={`absolute inset-0 transition-colors ${isOpen ? 'bg-gray-50' : 'bg-white'}`}></div>
                )}

                {/* عنوان القسم */}
                <h2 className="text-2xl sm:text-3xl font-black relative z-10 drop-shadow-lg" style={{ color: bgImage ? '#fff' : primaryColor }}>
                  {category.title || 'قسم جديد'}
                </h2>
                
                {/* أيقونة الفتح/الإغلاق */}
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 shadow-sm relative z-10 backdrop-blur-sm border border-white/20"
                  style={{ 
                    backgroundColor: bgImage ? 'rgba(0,0,0,0.4)' : (isOpen ? primaryColor : lightColor), 
                    color: bgImage ? '#fff' : (isOpen ? '#fff' : primaryColor), 
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' 
                  }}
                >
                  ▼
                </div>
              </button>

              {/* قائمة الوجبات */}
              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-4 bg-gray-50/50">
                  <div className="flex flex-col gap-4">
                    {category.items?.map((item: any, i: number) => (
                      <div 
                        key={i} 
                        onClick={() => { setActiveItem(item); if(setSelectedItem) setSelectedItem(item); }}
                        className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-gray-300 transition-colors cursor-pointer group"
                      >
                        <div className="flex-1 pr-2 sm:pr-4">
                          <h3 className="font-bold text-gray-900 text-lg group-hover:text-gray-700 transition-colors">{item.name || 'اسم الوجبة'}</h3>
                          {item.description && <p className="text-sm text-gray-500 mt-1 font-medium leading-relaxed line-clamp-2">{item.description}</p>}
                        </div>
                        
                        {/* الصورة الكبيرة والسعر بالأسفل */}
                        <div className="text-left flex flex-col items-center gap-2 shrink-0 ml-2">
                          {item.image && (
                            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl shadow-sm border border-gray-100" />
                          )}
                          <span className="font-black text-base sm:text-lg bg-gray-50 px-3 py-1 rounded-xl border border-gray-100 w-full text-center" style={{ color: primaryColor }} dir="ltr">
                            ₪{item.price || '0'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* البطاقة المنبثقة (Modal) مع السعر أسفل اليسار */}
      {activeItem && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={() => setActiveItem(null)}
          dir="rtl"
        >
          <div 
            className="bg-white rounded-[2rem] overflow-hidden w-full max-w-md shadow-2xl relative animate-fade-in" 
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setActiveItem(null)} 
              className="absolute top-4 right-4 bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/70 z-10 transition-colors text-sm"
            >
              ✖
            </button>
            
            {activeItem.image && (
              <div className="w-full h-56 bg-gray-100 relative">
                <img src={activeItem.image} alt={activeItem.name} className="w-full h-full object-cover" />
              </div>
            )}
            
            <div className="p-6 pb-20 relative min-h-[160px]">
              <h3 className="text-2xl font-black text-gray-900 mb-2">{activeItem.name}</h3>
              {activeItem.description && (
                <p className="text-gray-600 font-medium leading-relaxed">{activeItem.description}</p>
              )}
              
              <div className="absolute bottom-6 left-6">
                <span className="font-black text-xl px-4 py-2 rounded-2xl shadow-sm border border-[#eee9df]" style={{ backgroundColor: lightColor, color: primaryColor }} dir="ltr">
                  ₪{activeItem.price || '0'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}