"use client";
import { useState, useRef } from 'react';
import {
  Info,
  Clock3,
  Palette,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import RestaurantInfoFields, { countDigits } from './RestaurantInfoFields';
import RestaurantHoursFields from './RestaurantHoursFields';
import RestaurantVisualFields from './RestaurantVisualFields';
import TemplateSelector from './TemplateSelector';

export default function RestaurantSettings({ data, updateField, handleFileUpload, uploadingLogo, uploadingBg, t }: any) {
  // 1 = معلومات، 2 = ساعات، 3 = تصميم، 0 = كل شيء مغلق (تم الإكمال)
  const [openSection, setOpenSection] = useState<number>(1);
  
  const infoSectionRef = useRef<HTMLDivElement>(null);
  const hoursSectionRef = useRef<HTMLDivElement>(null);
  const visualSectionRef = useRef<HTMLDivElement>(null);

  const validateStep1 = () => {
    if (!data.phone || countDigits(data.phone) !== 10) {
      alert(t.trustSection?.phoneErrorExactly || '⚠️ رقم الهاتف يجب أن يتكون من 10 أرقام بالضبط');
      return false;
    }
    if (!data.isHomeBusiness && (!data.city || data.city.trim() === '' || !data.address || data.address.trim() === '')) {
      alert(t.alertLocation || "الرجاء تعبئة المدينة والشارع أو اختيار 'عمل من البيت' للبدء!");
      return false;
    }
    return true;
  };

  const handleNext1 = () => {
    if (!validateStep1()) return;
    setOpenSection(2);
    setTimeout(() => {
      hoursSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 350);
  };

  const handleNext2 = () => {
    setOpenSection(3);
    setTimeout(() => {
      visualSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 350);
  };

  const handleFinish = () => {
    setOpenSection(0);
  };

  return (
    <div className="space-y-4 mb-10">
      
      {/* 🚀 القسم الأول: تفاصيل المطعم */}
      <div 
        ref={infoSectionRef}
        className={`scroll-mt-24 bg-white rounded-[2.5rem] shadow-sm border overflow-hidden transition-all duration-500 ${openSection === 1 ? 'border-[#203c25] ring-4 ring-[#203c25]/10' : 'border-[#eee9df] hover:border-[#d8cbb8]'}`}
      >
        <div 
          className="p-6 flex items-center justify-between cursor-pointer bg-[#fdfbf7]" 
          onClick={() => {
            setOpenSection(openSection === 1 ? 0 : 1);
            if (openSection !== 1) {
              setTimeout(() => infoSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
            }
          }}
        >
          <div className="flex items-center gap-4">
            <div className="bg-white text-[#203c25] p-3 rounded-2xl shadow-sm border border-[#eee9df]">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-black text-lg text-[#203c25]">{t.setupStep1Title}</h2>
              <p className="text-sm font-bold text-gray-500 mt-1">{t.setupStep1Desc}</p>
            </div>
          </div>
          {openSection === 1 ? <ChevronUp className="w-6 h-6 text-gray-400" /> : <ChevronDown className="w-6 h-6 text-gray-400" />}
        </div>

        <div className={`transition-all duration-500 ease-in-out ${openSection === 1 ? 'max-h-[2500px] opacity-100 p-6 pt-0 bg-[#fdfbf7]' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="pt-4 border-t border-[#eee9df]">
            <RestaurantInfoFields data={data} updateField={updateField} t={t} />
            <button onClick={handleNext1} className="w-full mt-8 bg-[#203c25] text-white font-black py-4 rounded-xl hover:bg-[#152718] transition-all shadow-lg shadow-[#203c25]/20 hover:scale-[1.02] active:scale-95">
              {t.setupNextHoursBtn}
            </button>
          </div>
        </div>
      </div>

      {/* 🚀 القسم الثاني: ساعات العمل */}
      <div 
        ref={hoursSectionRef} 
        className={`scroll-mt-24 bg-white rounded-[2.5rem] shadow-sm border overflow-hidden transition-all duration-500 ${openSection === 2 ? 'border-[#203c25] ring-4 ring-[#203c25]/10' : 'border-[#eee9df] hover:border-[#d8cbb8]'}`}
      >
        <div 
          className="p-6 flex items-center justify-between cursor-pointer bg-[#fdfbf7]" 
          onClick={() => { 
            if (validateStep1()) {
              setOpenSection(openSection === 2 ? 0 : 2);
              if (openSection !== 2) {
                setTimeout(() => hoursSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
              }
            } 
          }}
        >
          <div className="flex items-center gap-4">
            <div className="bg-white text-[#203c25] p-3 rounded-2xl shadow-sm border border-[#eee9df]">
              <Clock3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-black text-lg text-[#203c25]">{t.setupStep2Title}</h2>
              <p className="text-sm font-bold text-gray-500 mt-1">{t.setupStep2Desc}</p>
            </div>
          </div>
          {openSection === 2 ? <ChevronUp className="w-6 h-6 text-gray-400" /> : <ChevronDown className="w-6 h-6 text-gray-400" />}
        </div>

        <div className={`transition-all duration-500 ease-in-out ${openSection === 2 ? 'max-h-[1500px] opacity-100 p-6 pt-0 bg-[#fdfbf7]' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="pt-4 border-t border-[#eee9df]">
            <RestaurantHoursFields data={data} updateField={updateField} t={t} />
            <button onClick={handleNext2} className="w-full mt-8 bg-[#203c25] text-white font-black py-4 rounded-xl hover:bg-[#152718] transition-all shadow-lg shadow-[#203c25]/20 hover:scale-[1.02] active:scale-95">
              {t.setupNextVisualBtn}
            </button>
          </div>
        </div>
      </div>

      {/* 🚀 القسم الثالث: الهوية البصرية والقالب */}
      <div 
        ref={visualSectionRef} 
        className={`scroll-mt-24 bg-white rounded-[2.5rem] shadow-sm border overflow-hidden transition-all duration-500 ${openSection === 3 ? 'border-[#203c25] ring-4 ring-[#203c25]/10' : 'border-[#eee9df] hover:border-[#d8cbb8]'}`}
      >
        <div 
          className="p-6 flex items-center justify-between cursor-pointer bg-[#fdfbf7]" 
          onClick={() => { 
            if (validateStep1()) {
              setOpenSection(openSection === 3 ? 0 : 3);
              if (openSection !== 3) {
                setTimeout(() => visualSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
              }
            } 
          }}
        >
          <div className="flex items-center gap-4">
            <div className="bg-white text-[#203c25] p-3 rounded-2xl shadow-sm border border-[#eee9df]">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-black text-lg text-[#203c25]">{t.setupStep3Title}</h2>
              <p className="text-sm font-bold text-gray-500 mt-1">{t.setupStep3Desc}</p>
            </div>
          </div>
          {openSection === 3 ? <ChevronUp className="w-6 h-6 text-gray-400" /> : <ChevronDown className="w-6 h-6 text-gray-400" />}
        </div>

        <div className={`transition-all duration-500 ease-in-out ${openSection === 3 ? 'max-h-[2500px] opacity-100 p-6 pt-0 bg-[#fdfbf7]' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="pt-4 border-t border-[#eee9df]">
            <RestaurantVisualFields data={data} handleFileUpload={(e: any, type: 'logo' | 'background') => handleFileUpload(e, type)} uploadingLogo={uploadingLogo} uploadingBg={uploadingBg} t={t} />

            <div className="mt-8 pt-8 border-t border-[#eee9df]">
              <h3 className="font-black text-lg text-[#203c25] mb-4">{t.templatesTitle}</h3>
              <TemplateSelector template={data.template} updateField={updateField} t={t} />
            </div>
            
            <button onClick={handleFinish} className="w-full mt-8 bg-[#203c25] text-white font-black py-4 rounded-xl hover:bg-[#152718] transition-all shadow-lg shadow-[#203c25]/20 hover:scale-[1.02] active:scale-95">
              {t.setupFinishBtn}
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}