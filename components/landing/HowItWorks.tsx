"use client";
import React from 'react';

export default function HowItWorks({ t, direction = 'rtl' }: { t: any, direction?: 'rtl' | 'ltr' }) {
  const steps = [
    { 
      title: t.step1Title || "تصميم هويتك", 
      desc: t.step1Desc || "أدخل اسم مطعمك وارفع شعارك الخاص.",
      icon: "🎨",
      bgColor: "bg-[#e8f0fe]", // أزرق فاتح
      borderColor: "border-[#d2e3fc]"
    },
    { 
      title: t.step2Title || "إضافة الوجبات", 
      desc: t.step2Desc || "أضف الأقسام والأسعار مع وصف بالذكاء الاصطناعي.",
      icon: "🤖",
      bgColor: "bg-[#e6f4ea]", // أخضر فاتح
      borderColor: "border-[#ceead6]"
    },
    { 
      title: t.step3Title || "إنشاء حساب", 
      desc: t.step3Desc || "احفظ عملك بضغطة زر لتتمكن من التعديل مستقبلاً.",
      icon: "🔒",
      bgColor: "bg-[#f3e8fd]", // بنفسجي فاتح
      borderColor: "border-[#e9d2fd]"
    },
    { 
      title: t.step4Title || "تفعيل ونشر", 
      desc: t.step4Desc || "اشتراك شهري 49.90 ₪ للحصول على رابط و QR Code.",
      icon: "🚀",
      bgColor: "bg-[#fef0e0]", // برتقالي فاتح
      borderColor: "border-[#fce8d0]"
    },
  ];

  return (
    <section className="w-full py-16 md:py-24 relative z-20 antialiased">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        
        {/* 🚀 العنوان الرئيسي: حافظنا على قوته مع تضييق المسافات قليلاً للأناقة */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#203c25] mb-12 md:mb-20 text-center tracking-tight">
          {t.howItWorksTitle || "كيف يعمل النظام؟"}
        </h2>

        {/* 🚀 Flow Container */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-4 lg:gap-6">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              
              {/* 📦 المربع (Card) */}
              <div className={`relative flex-1 w-full max-w-[260px] rounded-2xl border ${step.bgColor} ${step.borderColor} p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1`}>
                
                {/* 🔢 الرقم على الزاوية: كبرناه شوي ليعطي توازن */}
                <div className="absolute -top-4 rtl:-right-3 ltr:-left-3 w-10 h-10 bg-white border-2 border-[#203c25] text-[#203c25] rounded-full flex items-center justify-center font-black text-base shadow-sm z-10">
                  {index + 1}
                </div>

                {/* 🎯 الأيقونة */}
                <div className="w-14 h-14 rounded-full border-2 border-dashed border-gray-400/60 bg-white flex items-center justify-center text-2xl mb-5 shadow-sm">
                  {step.icon}
                </div>

                {/* 📝 النصوص: هون السحر بالتنسيق الجديد */}
                <h3 className="text-lg md:text-xl font-bold text-[#203c25] mb-2.5 leading-tight">
                  {step.title}
                </h3>
                <p className="text-[13px] md:text-sm text-gray-600 font-medium leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* ➡️ السهم بين المربعات */}
              {index < steps.length - 1 && (
                <div className="hidden md:flex text-gray-400">
                  <svg 
                    className={`w-6 h-6 ${direction === 'rtl' ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path>
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

      </div>
    </section>
  );
}