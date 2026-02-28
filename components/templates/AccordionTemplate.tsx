"use client";
import { useState } from 'react';

export default function AccordionTemplate({ menu, theme, setSelectedItem }: any) {
  const [openCategory, setOpenCategory] = useState<number | null>(0);
  const toggleCategory = (idx: number) => setOpenCategory(openCategory === idx ? null : idx);

  return (
    <div className="min-h-screen text-gray-900 pb-16 font-sans selection:bg-blue-100" dir="rtl" style={{ backgroundColor: theme.light }}>
      <div className="relative h-32 sm:h-40 rounded-b-[3rem] shadow-sm" style={{ backgroundColor: theme.primary }}>
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
      </div>

      <header className="px-4 text-center flex flex-col items-center -mt-14 relative z-10 mb-8">
        {menu.logo ? (
          <div className="w-28 h-28 rounded-full overflow-hidden border-[6px] border-white shadow-lg shrink-0 bg-white mb-3">
            <img src={menu.logo} alt="Logo" className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="w-28 h-28 rounded-full border-[6px] border-white shadow-lg text-white flex items-center justify-center text-4xl font-bold mb-3" style={{ backgroundColor: theme.primary }}>
            {menu.restaurantName.substring(0, 1)}
          </div>
        )}
        <h1 className="text-4xl font-black text-gray-900 tracking-tight drop-shadow-sm">{menu.restaurantName}</h1>
        {menu.location && <p className="text-gray-600 text-sm font-bold mt-2 bg-white/50 backdrop-blur-sm px-4 py-1.5 rounded-full mt-3">📍 {menu.location}</p>}
      </header>

      <main className="max-w-xl mx-auto p-4 space-y-4">
        {menu.categories?.map((category: any, idx: number) => {
          const isOpen = openCategory === idx;
          
          // 🚀 السحر هون: بنبحث عن أول وجبة جوا القسم عندها صورة عشان نستخدمها كخلفية
          const bgImage = category.items?.find((item: any) => item.image)?.image;

          return (
            <div key={idx} className="flex flex-col">
              
              <button onClick={() => toggleCategory(idx)} className={`relative w-full h-28 sm:h-32 rounded-[2rem] overflow-hidden shadow-sm transition-all duration-300 group flex items-center justify-center border-2 border-white ${isOpen ? 'scale-[1.02] shadow-md' : 'hover:scale-[1.01]'}`}>
                
                {/* ✨ عرض الصورة كخلفية إذا موجودة */}
                {bgImage ? (
                  <>
                    <img src={bgImage} alt={category.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    {/* طبقة سوداء شفافة عشان النص يضل مقروء وواضح */}
                    <div className={`absolute inset-0 transition-colors duration-500 ${isOpen ? 'bg-black/60' : 'bg-black/40 group-hover:bg-black/50'}`}></div>
                    {/* لمسة فنية: طبقة خفيفة جداً بلون المطعم تندمج مع الصورة */}
                    <div className="absolute inset-0 mix-blend-multiply opacity-40" style={{ backgroundColor: theme.primary }}></div>
                  </>
                ) : (
                  // إذا مافي ولا صورة بالقسم، بنرجع للون السادة
                  <div className="absolute inset-0 transition-colors duration-500" style={{ backgroundColor: isOpen ? theme.primary : '#374151' }}></div>
                )}

                {/* اسم القسم */}
                <h2 className="relative z-10 text-3xl sm:text-4xl font-black tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                  {category.title}
                </h2>
                
                {/* السهم */}
                <div className={`absolute right-5 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? 'bg-white text-black font-bold' : 'bg-white/30 text-white backdrop-blur-sm'}`}>
                  {isOpen ? '▲' : '▼'}
                </div>
              </button>

              {/* القائمة المنسدلة للوجبات (الوجبة الأولى بتضل تبين هون طبيعي) */}
              {isOpen && (
                <div className="mt-3 space-y-3 px-1 animate-fade-in-up pb-4">
                  {category.items?.map((item: any, i: number) => (
                    <div key={i} onClick={() => setSelectedItem(item)} className="bg-white/80 backdrop-blur-md rounded-2xl p-3 flex gap-4 shadow-sm border border-white items-center cursor-pointer transition-colors group hover:shadow-md hover:bg-white">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 text-base">{item.name}</h3>
                        <p className="text-gray-500 text-xs mt-1 line-clamp-2">{item.description}</p>
                        <div className="font-black text-sm mt-2" style={{ color: theme.primary }}>₪{item.price}</div>
                      </div>
                      {item.image && (
                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-white shadow-sm">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </main>
    </div>
  );
}