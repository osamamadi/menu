"use client";
import { useState } from 'react';

export default function ClassicTemplate({ menu, theme, setSelectedItem }: any) {
  const [activeCategory, setActiveCategory] = useState<number>(0);
  
  // 🚀 حالة فتح وإغلاق البطاقة المنبثقة
  const [activeItem, setActiveItem] = useState<any>(null);

  return (
    <div className="min-h-screen text-gray-900 pb-10 font-sans selection:bg-blue-100" dir="rtl" style={{ background: `linear-gradient(180deg, ${theme.light} 0%, rgba(248,249,250,1) 40%, rgba(248,249,250,1) 100%)` }}>
      <header className="px-4 py-8 text-center mb-2 flex flex-col items-center">
        {menu.logo ? (
          <div className="flex flex-col items-center gap-2 mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md shrink-0 bg-white" style={{ borderColor: theme.light }}>
              <img src={menu.logo} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">{menu.restaurantName}</h1>
          </div>
        ) : (
          <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-4 mt-2">{menu.restaurantName}</h1>
        )}

        {(menu.location || menu.openingDays || menu.openingHours || menu.phone) && (
          <div className="max-w-md w-full mx-auto bg-white/80 backdrop-blur-md border border-white rounded-3xl p-4 shadow-sm flex flex-col gap-3">
            {menu.location && (
              <div className="flex items-center justify-center gap-1.5 text-gray-800 text-sm font-bold border-b border-gray-100 pb-3">
                <span className="text-lg" style={{ color: theme.primary }}>📍</span> {menu.location}
              </div>
            )}
            {(menu.openingDays || menu.openingHours) && (
              <div className="flex flex-wrap items-center justify-center gap-2 border-b border-gray-100 pb-3">
                <span className="text-gray-400 text-base">🕒</span>
                {menu.openingDays && <span className="text-gray-700 text-sm font-bold">{menu.openingDays}</span>}
                {menu.openingDays && menu.openingHours && <span className="text-gray-300 text-sm">|</span>}
                {menu.openingHours && <span dir="ltr" className="bg-white px-3 py-1 rounded-lg border border-gray-100 font-bold text-gray-800 text-sm shadow-sm">{menu.openingHours}</span>}
              </div>
            )}
            {menu.phone && (
              <div className="flex flex-row items-center justify-center gap-2.5 pt-1">
                <p className="font-bold text-xs text-gray-500">للتواصل والطلب:</p>
                <a href={`tel:${menu.phone}`} className="font-black text-2xl hover:opacity-80 transition-opacity flex items-center gap-1.5" style={{ color: theme.primary }} dir="ltr">
                  <span className="text-xl">📞</span> {menu.phone}
                </a>
              </div>
            )}
          </div>
        )}
      </header>

      <div className="sticky top-0 z-30 pt-1 pb-3 px-4 backdrop-blur-md" style={{ backgroundColor: `${theme.light}CC` }}>
        <div className="flex gap-2.5 overflow-x-auto custom-scrollbar pb-1 snap-x">
          {menu.categories?.map((category: any, idx: number) => (
            <button key={idx} onClick={() => setActiveCategory(idx)} className={`whitespace-nowrap px-6 py-2.5 rounded-full border-2 font-bold transition-all duration-300 snap-center text-sm shadow-sm`} style={activeCategory === idx ? { backgroundColor: theme.primary, borderColor: theme.primary, color: '#fff', transform: 'scale(1.05)' } : { backgroundColor: '#fff', borderColor: 'transparent', color: '#4b5563' }}>
              {category.title}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-3xl mx-auto p-4 mt-2 min-h-[50vh]">
        {menu.categories?.map((category: any, idx: number) => {
          if (activeCategory !== idx) return null;
          return (
            <div key={`cat-${idx}`} className="animate-fade-in-up">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pb-8">
                {category.items?.map((item: any, i: number) => (
                  <div key={i} onClick={() => { setActiveItem(item); if(setSelectedItem) setSelectedItem(item); }} className="bg-white rounded-[1.5rem] overflow-hidden shadow-sm border border-white flex flex-col hover:shadow-lg transition-all group cursor-pointer active:scale-[0.98]">
                    <div className="w-full aspect-square bg-gray-50 relative overflow-hidden">
                      {item.image ? <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> : <div className="w-full h-full flex items-center justify-center text-gray-200" style={{ backgroundColor: theme.light }}><span className="text-3xl">🍽️</span></div>}
                      
                      {/* 🚀 التعديل هون: السعر صار بالزاوية اليسرى السفلية مع تصميم أنيق */}
                      <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-xl shadow-md font-black text-sm z-10 bg-white/95 backdrop-blur-sm" style={{ color: theme.primary }} dir="ltr">
                        ₪{item.price}
                      </div>
                      
                    </div>
                    <div className="p-4 flex flex-col flex-1 bg-white">
                      <h3 className="font-bold text-gray-900 text-sm leading-tight mb-1">{item.name}</h3>
                      <p className="text-gray-500 text-[10px] sm:text-xs line-clamp-2 leading-relaxed flex-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </main>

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
                <span className="font-black text-xl px-4 py-2 rounded-2xl shadow-sm border border-[#eee9df]" style={{ backgroundColor: theme?.light || '#f4f1ea', color: theme?.primary || '#203c25' }} dir="ltr">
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