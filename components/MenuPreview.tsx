export default function MenuPreview({ data }: { data: any }) {
  return (
    <div className="h-full overflow-y-auto bg-[#fdfcfaf0] text-gray-900 pb-10 font-sans custom-scrollbar" dir="rtl">
      {/* الـ Header الجديد مع معلومات الدوام والاتصال المدمجة */}
      <header className="bg-white shadow-sm p-6 text-center rounded-b-2xl mb-6">
        <h1 className="text-2xl font-bold text-gray-800">{data.restaurantName || 'اسم المطعم'}</h1>
        <p className="text-gray-500 mt-1 text-sm">{data.description || 'الوصف يظهر هنا'}</p>

        {/* صندوق معلومات الطلب والدوام */}
        <div className="mt-4 bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col items-center text-center shadow-inner">
          <div className="mb-3 text-gray-700 w-full flex justify-between items-center px-1 text-sm font-medium border-b border-gray-200 pb-2">
            <span>{data.openingDays || 'أيام العمل'}:</span>
            <span dir="ltr" className="bg-white px-2 py-1 rounded shadow-sm border border-gray-100 font-bold text-gray-800 text-xs">
              {data.openingHours || 'غير محدد'}
            </span>
          </div>
          
          <div className="flex flex-col items-center gap-1">
            <p className="font-bold text-md text-green-600">اطلب الآن</p>
            <p className="text-gray-600 text-xs">{data.orderMessage || 'نستقبل طلباتكم'}</p>
            <span className="text-blue-600 font-black text-lg mt-1" dir="ltr">
              {data.phone || 'رقم الهاتف'}
            </span>
          </div>
        </div>
      </header>

      <main className="p-4">
        {data.categories.map((category: any, idx: number) => (
          <div key={idx} className="mb-6">
            <h2 className="text-xl font-bold border-b-2 border-gray-200 pb-1 mb-3 text-gray-700">
              {category.title || 'اسم القسم'}
            </h2>
            <div className="flex flex-col gap-3">
              {category.items.map((item: any, i: number) => (
                <div key={i} className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-md text-black">{item.name || 'اسم الطبق'}</h3>
                    <p className="text-gray-500 text-xs mt-1">{item.description}</p>
                    <div className="text-md font-bold text-gray-800 mt-2">
                      ₪{item.price || '0'}
                    </div>
                  </div>
                  {item.image && (
                    <div className="w-20 h-20 shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg shadow-sm border border-gray-100" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}