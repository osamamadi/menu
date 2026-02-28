import Link from 'next/link';
import dbConnect from '../../lib/db';
import Menu from '../../lib/models/Menu';

// 🚀 هذا السطر بيمنع الكاش وبيخلي الصفحة دايماً تجيب أحدث المطاعم
export const dynamic = 'force-dynamic';

export default async function AllMenusPage() {
  await dbConnect();
  
  // بنجيب كل المنيوهات من الداتابيس ونرتبهم من الأحدث للأقدم
  const menusDoc = await Menu.find({}).sort({ createdAt: -1 }).lean();
  const menus = JSON.parse(JSON.stringify(menusDoc));

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 py-12 px-4 sm:px-6 font-sans selection:bg-blue-100" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* ترويسة الصفحة */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-black text-[#0f172a] mb-4 tracking-tight drop-shadow-sm">
            المطاعم المشتركة 📋
          </h1>
          <p className="text-gray-500 text-lg font-medium">
            جميع القوائم الرقمية التي تم إنشاؤها عبر منصتك
          </p>
        </header>

        {/* حالة إذا ما كان في ولا مطعم لسا */}
        {menus.length === 0 ? (
          <div className="bg-white p-12 rounded-[3rem] text-center shadow-sm border border-gray-100 max-w-lg mx-auto">
            <span className="text-7xl mb-6 block drop-shadow-md">📭</span>
            <h2 className="text-2xl font-black text-gray-800 mb-3">لا يوجد أي منيو بعد!</h2>
            <p className="text-gray-500 mb-8 font-medium">ابدأ بإنشاء أول منيو رقمي لمطعمك الآن.</p>
            <Link href="/" className="bg-blue-600 text-white font-bold py-4 px-10 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
              إنشاء منيو جديد 🚀
            </Link>
          </div>
        ) : (
          /* شبكة الكروت (Grid) لعرض المطاعم */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {menus.map((menu: any) => {
              // بنحسب عدد الوجبات الإجمالي لكل مطعم
              const totalItems = menu.categories?.reduce((acc: number, cat: any) => acc + (cat.items?.length || 0), 0) || 0;
              const menuLink = `/menus/${menu.slug || menu._id}`;

              return (
                <Link 
                  href={menuLink} 
                  key={menu._id} 
                  target="_blank" // يفتح بصفحة جديدة عشان ما تضيع لوحة التحكم
                  className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col items-center text-center relative overflow-hidden"
                >
                  
                  {/* اللوجو */}
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-50 shadow-sm mb-5 bg-white flex items-center justify-center shrink-0 z-10">
                    {menu.logo ? (
                      <img src={menu.logo} alt={menu.restaurantName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <span className="text-4xl opacity-50">🍽️</span>
                    )}
                  </div>

                  {/* معلومات المطعم */}
                  <h2 className="text-2xl font-black text-gray-900 mb-2 line-clamp-1 w-full px-2">
                    {menu.restaurantName}
                  </h2>
                  
                  {/* الموقع إذا توفر */}
                  <div className="h-6 mb-4">
                    {menu.location ? (
                      <p className="text-gray-500 text-sm font-bold flex items-center justify-center gap-1.5">
                        <span className="text-red-400 text-base">📍</span> <span className="line-clamp-1">{menu.location}</span>
                      </p>
                    ) : (
                      <span className="text-transparent">-</span> // عشان نحافظ على ترتيب الكروت حتى لو ما في موقع
                    )}
                  </div>

                  {/* إحصائيات المنيو (شريط تحت) */}
                  <div className="w-full flex justify-between items-center bg-[#f8f9fa] p-3.5 rounded-2xl mt-auto border border-gray-100/50">
                    <div className="flex flex-col flex-1">
                      <span className="text-[11px] text-gray-400 font-bold mb-0.5">الأقسام</span>
                      <span className="font-black text-gray-800 text-lg leading-none">{menu.categories?.length || 0}</span>
                    </div>
                    <div className="h-8 w-[2px] bg-gray-200 rounded-full mx-2"></div>
                    <div className="flex flex-col flex-1">
                      <span className="text-[11px] text-gray-400 font-bold mb-0.5">الوجبات</span>
                      <span className="font-black text-gray-800 text-lg leading-none">{totalItems}</span>
                    </div>
                  </div>

                  {/* زر عرض المنيو */}
                  <div className="w-full mt-4 bg-blue-50 text-blue-600 font-black py-3 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors text-sm">
                    عرض المنيو 👀
                  </div>

                </Link>
              );
            })}
          </div>
        )}
        
        {/* زر إضافة مطعم جديد بالأسفل */}
        {menus.length > 0 && (
          <div className="mt-16 text-center">
            <Link href="/" className="inline-flex items-center justify-center gap-3 bg-[#0f172a] text-white font-bold py-4 px-10 rounded-[2rem] hover:bg-gray-800 transition-transform hover:scale-105 shadow-xl shadow-black/10 active:scale-95">
              <span className="text-2xl leading-none mb-1">+</span> مطعم جديد
            </Link>
          </div>
        )}
        
      </div>
    </div>
  );
}