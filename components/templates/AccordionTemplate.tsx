"use client";
import { useState } from 'react';
import { Instagram, MessageCircle, Bike, MapPin, Clock, Phone } from 'lucide-react'; // 🚀 استيراد الأيقونات

export default function AccordionTemplate({ menu, theme, setSelectedItem }: any) {
  const primaryColor = theme?.primary || '#203c25';
  const lightColor = theme?.light || '#f4f1ea';
  
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeItem, setActiveItem] = useState<any>(null);

  return (
    <div className="min-h-screen pb-16 font-sans" style={{ backgroundColor: lightColor }} dir="rtl">
      
      {/* 🚀 الترويسة المضغوطة والأنيقة */}
      <div className="relative pb-6 text-center bg-white shadow-sm rounded-b-[2.5rem] z-10 overflow-hidden">
        
        {/* صورة الغلاف - تم تقليل الارتفاع */}
        <div className="absolute top-0 left-0 w-full h-36 sm:h-44 z-0 bg-gray-100">
          {menu.backgroundPic ? (
            <>
              <img src={menu.backgroundPic} alt="Cover" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-white opacity-90"></div>
            </>
          ) : (
             <div className="w-full h-full opacity-30" style={{ backgroundColor: primaryColor }}></div>
          )}
        </div>

        {/* تم تقليل الـ Padding لسحب المحتوى */}
        <div className="relative z-10 px-4 pt-24 sm:pt-28">
          
          {/* اللوجو */}
          <div className="inline-block relative mb-2">
            {menu?.logo ? (
              <img src={menu.logo} alt="Logo" className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-[1.5rem] object-cover shadow-lg border-[4px] border-white bg-white" />
            ) : (
              <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-[1.5rem] flex items-center justify-center text-4xl shadow-lg border-[4px] border-white bg-white" style={{ color: primaryColor }}>
                🍽️
              </div>
            )}
          </div>
          
          {/* اسم المطعم والوصف */}
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-1 tracking-tight">{menu?.restaurantName || 'اسم المطعم'}</h1>
          {menu.shortDescription && (
            <p className="mt-1 mb-3 text-gray-500 font-bold text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">{menu.shortDescription}</p>
          )}

          {/* 🚀 أزرار التواصل (Widgets) */}
          <div className="flex gap-2.5 justify-center mb-4">
            {menu.socials?.haat && (
              <a href={menu.socials.haat} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white shadow flex items-center justify-center hover:scale-110 hover:-translate-y-1 transition-all border border-gray-100" style={{ color: '#E01A4F' }}>
                <Bike strokeWidth={2.5} size={18} />
              </a>
            )}
            {menu.socials?.whatsapp && (
              <a href={`https://wa.me/${menu.socials.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white shadow flex items-center justify-center hover:scale-110 hover:-translate-y-1 transition-all border border-gray-100" style={{ color: '#25D366' }}>
                <MessageCircle strokeWidth={2.5} size={18} />
              </a>
            )}
            {menu.socials?.insta && (
              <a href={menu.socials.insta} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white shadow flex items-center justify-center hover:scale-110 hover:-translate-y-1 transition-all border border-gray-100" style={{ color: '#E1306C' }}>
                <Instagram strokeWidth={2.5} size={18} />
              </a>
            )}
          </div>

          {/* 🚀 بطاقة تفاصيل المطعم المدمجة */}
          {(menu?.location || menu?.city || menu?.address || menu?.openingDays || menu?.openingHours || menu?.phone) && (
            <div className="max-w-sm w-full mx-auto bg-gray-50/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-3 shadow-sm flex flex-col gap-2">
              
              {(menu?.city || menu?.address || menu?.location) && (
                <div className="flex items-center justify-center gap-1.5 text-gray-800 text-[13px] font-bold border-b border-gray-200/60 pb-2">
                  <MapPin size={16} style={{ color: primaryColor }} />
                  {[menu?.city, menu?.address, menu?.location].filter(Boolean).join('، ')}
                </div>
              )}

              {(menu?.openingDays || menu?.openingHours) && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 border-b border-gray-200/60 pb-2">
                  <Clock size={15} className="text-gray-400" />
                  {menu?.openingDays && <span className="text-gray-700 text-xs font-bold">{menu.openingDays}</span>}
                  {menu?.openingDays && menu?.openingHours && <span className="text-gray-300 text-xs">|</span>}
                  {menu?.openingHours && (
                    <span dir="ltr" className="bg-white px-2 py-0.5 rounded-lg border border-gray-100 font-bold text-gray-800 text-[11px] shadow-sm">
                      {menu.openingHours}
                    </span>
                  )}
                </div>
              )}

              {menu?.phone && (
                <div className="flex flex-row items-center justify-center gap-2 pt-0.5">
                  <a href={`tel:${menu.phone}`} className="font-black text-lg hover:opacity-80 transition-opacity flex items-center gap-1.5" style={{ color: primaryColor }} dir="ltr">
                    <Phone size={15} /> {menu.phone}
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* محتوى الأقسام */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 mt-6 relative z-0 space-y-4">
        {menu?.categories?.map((category: any, index: number) => {
          const isOpen = openIndex === index;
          const bgImage = category.items?.[0]?.image;

          return (
            <div key={index} className="bg-white rounded-[1.5rem] shadow-sm overflow-hidden border border-gray-100">
              
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="relative w-full flex justify-between items-center p-5 sm:px-6 transition-all duration-300 min-h-[100px] overflow-hidden group"
              >
                {bgImage ? (
                  <>
                    <img src={bgImage} alt={category.title} className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors duration-300"></div>
                  </>
                ) : (
                  <div className={`absolute inset-0 transition-colors ${isOpen ? 'bg-gray-50' : 'bg-white'}`}></div>
                )}

                <h2 className="text-xl sm:text-2xl font-black relative z-10 drop-shadow-md" style={{ color: bgImage ? '#fff' : primaryColor }}>
                  {category.title || 'قسم جديد'}
                </h2>
                
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 shadow-sm relative z-10 backdrop-blur-sm border border-white/20 text-xs"
                  style={{ 
                    backgroundColor: bgImage ? 'rgba(0,0,0,0.4)' : (isOpen ? primaryColor : lightColor), 
                    color: bgImage ? '#fff' : (isOpen ? '#fff' : primaryColor), 
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' 
                  }}
                >
                  ▼
                </div>
              </button>

              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-3 bg-gray-50/50">
                  <div className="flex flex-col gap-3">
                    {category.items?.map((item: any, i: number) => (
                      <div 
                        key={i} 
                        onClick={() => { setActiveItem(item); if(setSelectedItem) setSelectedItem(item); }}
                        className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-gray-300 transition-colors cursor-pointer group"
                      >
                        <div className="flex-1 pr-2">
                          <h3 className="font-bold text-gray-900 text-sm sm:text-base group-hover:text-gray-700 transition-colors">{item.name || 'اسم الوجبة'}</h3>
                          {item.description && <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5 font-medium leading-relaxed line-clamp-2">{item.description}</p>}
                        </div>
                        
                        <div className="text-left flex flex-col items-center gap-1.5 shrink-0 ml-2">
                          {item.image && (
                            <img src={item.image} alt={item.name} className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg shadow-sm border border-gray-100" />
                          )}
                          <span className="font-black text-sm sm:text-base bg-gray-50 px-2 py-0.5 rounded-lg border border-gray-100 w-full text-center" style={{ color: primaryColor }} dir="ltr">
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

      {/* البطاقة المنبثقة (Modal) */}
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