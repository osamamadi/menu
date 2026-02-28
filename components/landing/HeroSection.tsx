"use client";

export default function HeroSection({ t, scrollToForm }: any) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center w-full px-4 pt-16 pb-12">
      <h1 className="text-5xl sm:text-6xl font-black text-black mb-6 leading-tight drop-shadow-sm text-center">
        {t.heroTitle1} <br/>
        <span className="text-[#203c25] underline decoration-[#d8cbb8] underline-offset-8">{t.heroTitle2}</span>
      </h1>
      <p className="text-xl text-gray-700 mb-10 max-w-2xl font-medium text-center">
        {t.heroSub}
      </p>
      
      <button 
        onClick={scrollToForm} 
        className="bg-[#203c25] hover:bg-[#152718] text-[#fdfbf7] font-bold py-4 px-10 rounded-full shadow-xl transition-all hover:scale-105 hover:shadow-2xl text-lg"
      >
        {t.heroBtn}
      </button>

      {/* خطوات العمل الـ 3 */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full px-4">
        {[
          { icon: '📝', title: t.step1Title, desc: t.step1Desc },
          { icon: '📸', title: t.step2Title, desc: t.step2Desc },
          { icon: '🚀', title: t.step3Title, desc: t.step3Desc },
        ].map((step, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-[#eee9df] hover:border-[#d8cbb8] transition-colors text-start">
            <div className="text-4xl mb-5">{step.icon}</div>
            <h3 className="font-black text-2xl text-black mb-3">{step.title}</h3>
            <p className="text-black text-base font-medium">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}