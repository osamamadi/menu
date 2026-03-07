"use client";
import React from 'react';
import { Store, NotebookText, UserPlus, QrCode, CreditCard } from 'lucide-react';

export default function HowItWorks({ t, direction = 'rtl' }: { t: any, direction?: 'rtl' | 'ltr' }) {
  const steps = [
    { 
      title: t.step1Title || "تصميم هويتك", 
      desc: t.step1Desc || "أدخل اسم مطعمك وارفع شعارك الخاص.",
      icon: <Store className="w-6 h-6 text-[#203c25]" strokeWidth={2} />,
      bgColor: "bg-[#e8f0fe]", 
      borderColor: "border-[#d2e3fc]"
    },
    { 
      title: t.step2Title || "إضافة الوجبات", 
      desc: t.step2Desc || "أضف الأقسام والأسعار مع وصف بالذكاء الاصطناعي.",
      icon: <NotebookText className="w-6 h-6 text-[#203c25]" strokeWidth={2} />,
      bgColor: "bg-[#e6f4ea]", 
      borderColor: "border-[#ceead6]"
    },
    { 
      title: t.step3Title || "إنشاء حساب", 
      desc: t.step3Desc || "احفظ عملك بضغطة زر لتتمكن من التعديل مستقبلاً.",
      icon: <UserPlus className="w-6 h-6 text-[#203c25]" strokeWidth={2} />,
      bgColor: "bg-[#f3e8fd]", 
      borderColor: "border-[#e9d2fd]"
    },
    { 
      title: t.step4Title || "تفعيل ونشر", 
      desc: t.step4Desc || "اشتراك شهري بسيط للحصول على رابط و QR Code.",
      icon: <QrCode className="w-8 h-8 text-[#203c25]" strokeWidth={2.5} />,
      bgColor: "bg-[#fef0e0]", 
      borderColor: "border-[#fce8d0]",
      isFinal: true
    },
  ];

  // 🚀 اكتشاف اللغة الحالية بناءً على النصوص الممررة لإعطاء الكلمة الدقيقة
  const isHebrew = t.step1Title === "עיצוב בסיסי";
  const isArabic = t.step1Title === "التصميم الأساسي" || direction === 'rtl' && !isHebrew;
  
  const monthlyLabel = isHebrew ? "לחודש" : (isArabic ? "شهرياً" : "monthly");

  return (
    <section className="w-full py-16 md:py-24 relative z-20 antialiased">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#203c25] mb-4 tracking-tight">
            {t.howItWorksTitle || "كيف تصنع منيو مطعمك؟"}
          </h2>
          <p className="text-gray-600 font-medium text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {isHebrew 
              ? "צעדים פשוטים וברורים מפרידים בינך לבין השקת התפריט הדיגיטלי שלך בתוך דקות ספורות."
              : isArabic 
                ? "خطوات بسيطة وواضحة تفصلك عن إطلاق المنيو الرقمي الخاص بك في دقائق معدودة."
                : "Simple and clear steps to launch your digital menu in just a few minutes."}
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-stretch justify-center gap-6 md:gap-4 lg:gap-6">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              
              <div className={`relative flex-1 w-full max-w-[260px] rounded-2xl border ${step.bgColor} ${step.borderColor} p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1`}>
                
                <div className="absolute -top-4 rtl:-right-3 ltr:-left-3 w-10 h-10 bg-white border-2 border-[#203c25] text-[#203c25] rounded-full flex items-center justify-center font-black text-base shadow-sm z-10">
                  {index + 1}
                </div>

                <div className={`w-14 h-14 rounded-full border-2 border-dashed border-gray-400/60 bg-white flex items-center justify-center mb-5 shadow-sm transition-transform duration-300 ${step.isFinal ? 'scale-110 border-[#203c25]/40 shadow-md ring-4 ring-white' : ''}`}>
                  {step.icon}
                </div>

                <h3 className="text-lg md:text-xl font-bold text-[#203c25] mb-2.5 leading-tight">
                  {step.title}
                </h3>
                <p className="text-[13px] md:text-sm text-gray-600 font-medium leading-relaxed flex-grow">
                  {step.desc}
                </p>

                {/* 💰 شارة السعر المبرزة بشكل احترافي مع دعم اللغات */}
                {step.isFinal && (
                  <div className="mt-4 bg-white/80 backdrop-blur-sm w-full py-2 px-3 rounded-xl border border-[#fce8d0] shadow-sm flex items-center justify-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#203c25]" />
                    <div className="text-sm font-black text-[#203c25] flex items-center gap-1" dir={isHebrew ? 'rtl' : 'ltr'}>
                      <span>49.90</span>
                      <span>₪</span>
                      <span className="text-xs font-bold text-gray-600 mx-0.5">
                        {isHebrew ? "" : "/ "}
                        {monthlyLabel}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:flex flex-col justify-center text-gray-400/70">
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