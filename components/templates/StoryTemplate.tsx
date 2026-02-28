"use client";

export default function StoryTemplate({ menu, theme, setSelectedItem }: any) {
  return (
    <div className="min-h-screen text-white pb-20 font-sans" dir="rtl" style={{ background: `linear-gradient(to bottom, #000000, ${theme.primary}20, #000000)` }}>
      <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/90 to-transparent pt-6 pb-10 px-4 flex items-center gap-3 pointer-events-none">
        {menu.logo && <img src={menu.logo} alt="Logo" className="w-12 h-12 rounded-full border-2 shadow-lg object-cover pointer-events-auto" style={{ borderColor: theme.primary }} />}
        <div>
          <h1 className="text-xl font-black text-white drop-shadow-md">{menu.restaurantName}</h1>
          {menu.location && <p className="text-white/70 text-xs font-medium">📍 {menu.location}</p>}
        </div>
      </header>

      <main className="pt-24 max-w-md mx-auto space-y-6 px-4">
        {menu.categories?.map((category: any, idx: number) => (
          <div key={idx} className="mb-12">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3 opacity-90">
              <span className="w-8 h-[2px]" style={{ backgroundColor: theme.primary }}></span>{category.title}
            </h2>
            <div className="space-y-6">
              {category.items?.map((item: any, i: number) => (
                <div key={i} onClick={() => setSelectedItem(item)} className="relative w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl bg-gray-900 cursor-pointer group border border-white/10">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-700 bg-gray-800" style={{ backgroundColor: theme.primary + '40' }}><span className="text-6xl">🍽️</span></div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 transform transition-transform duration-300">
                    <h3 className="text-3xl font-black text-white mb-2 drop-shadow-lg">{item.name}</h3>
                    <p className="text-gray-300 text-sm mb-5 line-clamp-3 leading-relaxed drop-shadow-md">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-5 py-2 rounded-full font-black text-xl shadow-lg" style={{ color: theme.light }}>₪{item.price}</span>
                      <button className="bg-white text-black font-bold px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors shadow-lg" style={{ color: theme.primary }}>تفاصيل 👀</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}