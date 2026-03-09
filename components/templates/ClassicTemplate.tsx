"use client";
import { useState } from 'react';
import { Instagram, MessageCircle, Bike, MapPin, Clock, Phone } from 'lucide-react'; // 🚀 استيراد أيقونات احترافية

export default function ClassicTemplate({ menu, theme, setSelectedItem }: any) {
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const [activeItem, setActiveItem] = useState<any>(null);

  return (
    <div className="min-h-screen text-gray-900 pb-10 font-sans selection:bg-blue-100 bg-[#f8f9fa]" dir="rtl">
      
      {/* 🚀 الهيدر المضغوط والاحترافي */}
      <header className="relative pb-5 mb-2">
        {/* صورة الغلاف - تم تقليل الارتفاع */}
        <div className="absolute top-0 left-0 w-full h-36 sm:h-44 z-0 bg-gray-200 overflow-hidden">
          {menu.backgroundPic ? (
            <>
              <img src={menu.backgroundPic} alt="Cover" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#f8f9fa] opacity-90"></div>
            </>
          ) : (
            <div className="w-full h-full" style={{ backgroundColor: theme.light }}></div>
          )}
        </div>

        {/* تم تقليل الـ Padding العلوي لسحب المحتوى للأعلى */}
        <div className="relative z-10 px-4 pt-24 sm:pt-28 text-center flex flex-col items-center">
          
          {/* اللوجو - تم تصغيره قليلاً لتقليل المساحة */}
          {menu.logo ? (
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-[4px] border-[#f8f9fa] shadow-md shrink-0 bg-white mb-2">
              <img src={menu.logo} alt="Logo" className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-[4px] border-[#f8f9fa] shadow-md flex items-center justify-center text-4xl bg-white mb-2" style={{ color: theme.primary }}>
              🍽️
            </div>
          )}

          {/* اسم المطعم والوصف */}
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{menu.restaurantName}</h1>
          {menu.shortDescription && (
            <p className="mt-1 text-gray-600 font-bold text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">{menu.shortDescription}</p>
          )}

          {/* 🚀 أزرار التواصل (Widgets) - تم ضغط المسافات */}
          <div className="flex gap-2.5 justify-center mt-3 mb-3">
            {menu.socials?.haat && (
              <a href={menu.socials.haat} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:scale-110 transition-transform border border-gray-100" style={{ color: '#E01A4F' }}>
                <Bike strokeWidth={2.5} size={18} />
              </a>
            )}
            {menu.socials?.whatsapp && (
              <a href={`https://wa.me/${menu.socials.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:scale-110 transition-transform border border-gray-100" style={{ color: '#25D366' }}>
                <MessageCircle strokeWidth={2.5} size={18} />
              </a>
            )}
            {menu.socials?.insta && (
              <a href={menu.socials.insta} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:scale-110 transition-transform border border-gray-100" style={{ color: '#E1306C' }}>
                <Instagram strokeWidth={2.5} size={18} />
              </a>
            )}
          </div>

          {/* 🚀 تفاصيل المطعم (مدمجة وصغيرة) */}
          {(menu.location || menu.city || menu.address || menu.openingDays || menu.openingHours || menu.phone) && (
            <div className="max-w-sm w-full mx-auto bg-white/70 backdrop-blur-md border border-white rounded-2xl p-3 shadow-sm flex flex-col gap-2">
              
              {(menu.city || menu.address || menu.location) && (
                <div className="flex items-center justify-center gap-1.5 text-gray-800 text-[13px] font-bold border-b border-gray-100 pb-2">
                  <MapPin size={16} style={{ color: theme.primary }} /> 
                  {[menu.city, menu.address, menu.location].filter(Boolean).join('، ')}
                </div>
              )}

              {(menu.openingDays || menu.openingHours) && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 border-b border-gray-100 pb-2">
                  <Clock size={15} className="text-gray-400" />
                  {menu.openingDays && <span className="text-gray-700 text-xs font-bold">{menu.openingDays}</span>}
                  {menu.openingDays && menu.openingHours && <span className="text-gray-300 text-xs">|</span>}
                  {menu.openingHours && <span dir="ltr" className="bg-white px-2 py-0.5 rounded-lg border border-gray-100 font-bold text-gray-800 text-[11px] shadow-sm">{menu.openingHours}</span>}
                </div>
              )}

              {menu.phone && (
                <div className="flex flex-row items-center justify-center gap-2 pt-0.5">
                  <a href={`tel:${menu.phone}`} className="font-black text-lg hover:opacity-80 transition-opacity flex items-center gap-1.5" style={{ color: theme.primary }} dir="ltr">
                    <Phone size={15} /> {menu.phone}
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* شريط الأقسام */}
      <div className="sticky top-0 z-30 pt-2 pb-3 px-4 backdrop-blur-xl bg-[#f8f9fa]/90">
        <div className="flex gap-2.5 overflow-x-auto custom-scrollbar pb-1 snap-x">
          {menu.categories?.map((category: any, idx: number) => (
            <button key={idx} onClick={() => setActiveCategory(idx)} className={`whitespace-nowrap px-5 py-2 rounded-full border-2 font-bold transition-all duration-300 snap-center text-sm shadow-sm`} style={activeCategory === idx ? { backgroundColor: theme.primary, borderColor: theme.primary, color: '#fff', transform: 'scale(1.05)' } : { backgroundColor: '#fff', borderColor: 'transparent', color: '#4b5563' }}>
              {category.title}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-3xl mx-auto p-4 mt-1 min-h-[50vh]">
        {menu.categories?.map((category: any, idx: number) => {
          if (activeCategory !== idx) return null;
          return (
            <div key={`cat-${idx}`} className="animate-fade-in-up">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pb-8">
                {category.items?.map((item: any, i: number) => (
                  <div key={i} onClick={() => { setActiveItem(item); if(setSelectedItem) setSelectedItem(item); }} className="bg-white rounded-[1.25rem] overflow-hidden shadow-sm border border-white flex flex-col hover:shadow-lg transition-all group cursor-pointer active:scale-[0.98]">
                    <div className="w-full aspect-square bg-gray-50 relative overflow-hidden">
                      {item.image ? <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> : <div className="w-full h-full flex items-center justify-center text-gray-200" style={{ backgroundColor: theme.light }}><span className="text-3xl">🍽️</span></div>}
                      
                      <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg shadow-md font-black text-sm z-10 bg-white/95 backdrop-blur-sm" style={{ color: theme.primary }} dir="ltr">
                        ₪{item.price}
                      </div>
                      
                    </div>
                    <div className="p-3 flex flex-col flex-1 bg-white">
                      <h3 className="font-bold text-gray-900 text-[13px] leading-tight mb-1">{item.name}</h3>
                      <p className="text-gray-500 text-[10px] sm:text-[11px] line-clamp-2 leading-relaxed flex-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </main>

      {/* البطاقة المنبثقة */}
      {activeItem && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={() => setActiveItem(null)}
          dir="rtl"
        >
          <div className="bg-white rounded-[2rem] overflow-hidden w-full max-w-md shadow-2xl relative animate-fade-in" onClick={e => e.stopPropagation()}>
            <button onClick={() => setActiveItem(null)} className="absolute top-4 right-4 bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/70 z-10 transition-colors text-sm">✖</button>
            {activeItem.image && (
              <div className="w-full h-56 bg-gray-100 relative">
                <img src={activeItem.image} alt={activeItem.name} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-6 pb-20 relative min-h-[160px]">
              <h3 className="text-2xl font-black text-gray-900 mb-2">{activeItem.name}</h3>
              {activeItem.description && <p className="text-gray-600 font-medium leading-relaxed">{activeItem.description}</p>}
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