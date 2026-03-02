"use client";
import SharedRestaurantFields from '../SharedRestaurantFields';

export default function RestaurantForm({ t, info, setInfo, handleLogoUpload, uploadingLogo, handleContinue, formRef }: any) {
  
  // 🚀 التعديل السحري لحل مشكلة الكبسات! استخدمنا (prev) بدل (info)
  const updateField = (field: string, value: any) => {
    setInfo((prev: any) => ({ ...prev, [field]: value }));
  };

  return (
    <div ref={formRef} className="w-full max-w-xl mx-auto px-4 mt-12 mb-20">
      <div className="bg-white p-6 sm:p-10 rounded-[2.5rem] shadow-xl border border-[#eee9df]">
        <h2 className="text-3xl font-black text-black mb-8 text-center">{t.formTitle}</h2>
        
        <SharedRestaurantFields 
          data={info} 
          updateField={updateField} 
          handleFileUpload={handleLogoUpload} 
          uploadingLogo={uploadingLogo} 
          t={t} 
        />
          
        <button onClick={handleContinue} className="w-full bg-[#203c25] hover:bg-[#152718] text-[#fdfbf7] font-black py-4 rounded-2xl text-xl shadow-lg transition-transform hover:scale-105 active:scale-95 mt-8">
          {t.formBtn}
        </button>
      </div>
    </div>
  );
}