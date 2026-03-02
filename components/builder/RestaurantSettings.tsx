"use client";
import SharedRestaurantFields from '../SharedRestaurantFields';

export default function RestaurantSettings({ data, updateField, handleFileUpload, uploadingLogo, t }: any) {
  return (
    <details className="bg-white p-5 rounded-3xl shadow-sm border border-[#eee9df] group transition-all">
      <summary className="font-bold text-lg text-gray-800 cursor-pointer outline-none flex justify-between items-center list-none">
        <div className="flex items-center gap-3">
          <span className="bg-[#f4f1ea] text-[#203c25] p-2 rounded-xl text-xl">⚙️</span>
          {t.settingsTitle || 'إعدادات المطعم'}
        </div>
        <span className="text-gray-400 group-open:rotate-180 transition-transform text-xl">▼</span>
      </summary>
      
      <div className="pt-6 mt-2 border-t border-[#eee9df]">
        
        {/* استدعاء المكون المشترك السحري ✨ */}
        <SharedRestaurantFields 
          data={data} 
          updateField={updateField} 
          handleFileUpload={(e: any) => handleFileUpload(e, 'logo')} 
          uploadingLogo={uploadingLogo} 
          t={t} 
        />
        
      </div>
    </details>
  );
}