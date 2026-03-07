"use client";

import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function HeroSection({ t, scrollToForm, direction = 'rtl' }: { t: any, scrollToForm: () => void, direction?: 'rtl' | 'ltr' }) {
  const isRtl = direction === 'rtl';

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-10 md:py-24 relative z-20 overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
        
        {/* 1. القسم النصي */}
        <div className={`w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-start order-2 lg:order-1 ${isRtl ? 'lg:pr-4' : 'lg:pl-4'}`}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-[#203c25] mb-6 leading-[1.15] tracking-tight drop-shadow-sm">
            {t.heroTitle || t.formTitle || "اصنع منيو مطعمك بدقائق"}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 font-medium max-w-xl leading-relaxed mb-8 sm:mb-10">
            {t.heroDesc || "منصة احترافية تتيح لك بناء قائمة طعام رقمية لمطعمك بكل سهولة وبدون أي خبرة برمجية."}
          </p>
          <button 
            onClick={scrollToForm}
            className="w-full sm:w-auto bg-[#203c25] hover:bg-[#152718] text-[#fdfbf7] font-black py-4 px-10 rounded-full text-lg md:text-xl shadow-xl shadow-[#203c25]/20 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
          >
            {t.navStart || "ابدأ الآن"}
            {isRtl ? <ArrowLeft className="w-6 h-6 animate-pulse" /> : <ArrowRight className="w-6 h-6 animate-pulse" />}
          </button>
        </div>

        {/* 2. قسم الهواتف (فيديو وصورة) */}
        <div className="w-full lg:w-1/2 relative h-[450px] sm:h-[550px] md:h-[650px] flex items-center justify-center order-1 lg:order-2 max-w-md mx-auto lg:max-w-none mt-4 lg:mt-0">
          
          {/* الهاتف الخلفي (صورة ثابتة - بألوان كاملة وبدون تظليل) */}
          {/* 🚀 تمت إزالة opacity-90 لتكون الألوان كاملة */}
          <div className="absolute top-0 sm:top-6 rtl:right-2 ltr:left-2 md:rtl:right-10 md:ltr:left-10 w-[180px] sm:w-[220px] md:w-[260px] h-[380px] sm:h-[460px] md:h-[540px] bg-[#1a1a1a] rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3rem] border-[6px] sm:border-[8px] md:border-[10px] border-[#2a2a2a] shadow-2xl transform rotate-12 scale-90 overflow-hidden z-0 transition-transform duration-700 hover:rotate-6 hover:scale-95">
            {/* كاميرا الهاتف */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-4 sm:h-5 bg-[#2a2a2a] rounded-b-xl z-20"></div>
            {/* الصورة الثابتة */}
            <img 
              src="/hero/tutorial.jpeg" 
              alt="Menu Tutorial" 
              className="w-full h-full object-cover rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem]"
            />
            {/* 🚀 تم حذف طبقة التعتيم (bg-black/20) من هنا */}
          </div>

          {/* الهاتف الأمامي (فيديو متحرك) */}
          <div className="absolute bottom-0 sm:bottom-6 rtl:left-2 ltr:right-2 md:rtl:left-10 md:ltr:right-10 w-[200px] sm:w-[250px] md:w-[280px] h-[420px] sm:h-[520px] md:h-[580px] bg-black rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3rem] border-[8px] sm:border-[10px] md:border-[12px] border-[#111] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] transform -rotate-6 z-10 overflow-hidden ring-4 ring-white/10 transition-transform duration-700 hover:-rotate-2 hover:scale-105">
            {/* كاميرا الهاتف */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-5 sm:h-6 bg-[#111] rounded-b-2xl z-20"></div>
            {/* انعكاس زجاجي (Glare Effect) */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/10 to-transparent pointer-events-none z-30"></div>
            {/* الفيديو المتحرك */}
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem]"
            >
              <source src="/videos/demo.mp4" type="video/mp4" />
            </video>
          </div>

        </div>

      </div>
    </div>
  );
}