"use client";

import { Camera, Image as ImageIcon } from "lucide-react";
// 🚀 استيراد مكون اختيار القالب لدمجه هنا
import TemplateSelector from './TemplateSelector';

export default function RestaurantVisualFields({ data, updateField, handleFileUpload, uploadingLogo, uploadingBg, t }: any) {
  return (
    // 🚀 كبرنا عرض المربع (max-w-2xl) ليستوعب القوالب بشكل مريح
    <div className="w-full max-w-2xl mx-auto bg-white rounded-[2rem] border border-[#eee9df] shadow-sm overflow-hidden relative">
      
      {/* 1. صورة الغلاف (Background) */}
      <div className="relative w-full h-40 sm:h-48 bg-[#fdfbf7] flex flex-col items-center justify-center cursor-pointer group transition-all">
        <input 
          type="file" 
          accept="image/*" 
          onChange={(e) => handleFileUpload(e, 'background')} 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
        />
        
        {uploadingBg ? (
          <div className="flex flex-col items-center gap-2 text-[#203c25] animate-pulse z-0">
             <ImageIcon className="w-6 h-6" />
             <span className="text-xs font-bold">جاري الرفع...</span>
          </div>
        ) : data.backgroundPic ? (
          <>
            <img src={data.backgroundPic} alt="Background" className="w-full h-full object-cover z-0" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-0 flex items-center justify-center">
              <Camera className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md" />
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-400 group-hover:text-[#203c25] transition-colors z-0">
             <ImageIcon className="w-8 h-8 opacity-50" />
             <span className="text-sm font-bold">{t.bgPicLabel || 'صورة الغلاف (اختياري)'}</span>
          </div>
        )}
      </div>

      {/* 2. اللوجو (الذي يطفو فوق الغلاف) */}
      <div className="relative flex justify-center -mt-12 sm:-mt-16 pb-6">
        <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white bg-white shadow-md flex items-center justify-center overflow-hidden group cursor-pointer hover:border-[#203c25] transition-all z-20">
          <input 
            type="file" 
            accept="image/*" 
            onChange={(e) => handleFileUpload(e, 'logo')} 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30" 
          />
          
          {uploadingLogo ? (
            <span className="text-xs text-[#203c25] font-bold animate-pulse z-10">...</span>
          ) : data.logo ? (
            <>
              <img src={data.logo} alt="Logo" className="w-full h-full object-cover z-10" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors z-10 flex items-center justify-center">
                <Camera className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md" />
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center text-gray-400 group-hover:text-[#203c25] transition-colors z-10">
               <Camera className="w-6 h-6 mb-1 opacity-50" />
               <span className="text-[10px] font-bold text-center leading-tight">
                 {t.trustSection?.uploadLogoLabel || 'ارفع شعار\n(اختياري)'}
               </span>
            </div>
          )}
        </div>
      </div>

      {/* 🚀 3. دمج قسم اختيار القالب هنا تحت الصور مباشرة داخل نفس الكارد */}
      <div className="pt-2 pb-4">
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="h-px bg-[#eee9df] w-16 sm:w-24"></span>
          <h3 className="font-black text-sm text-gray-400 uppercase tracking-widest">{t.templatesTitle || 'اختر شكل المنيو'}</h3>
          <span className="h-px bg-[#eee9df] w-16 sm:w-24"></span>
        </div>
        
        {/* تمرير خصائص updateField للمكون */}
        <TemplateSelector template={data.template} updateField={updateField} t={t} />
      </div>

    </div>
  );
}