"use client";

import { useState } from "react";
import { FastAverageColor } from 'fast-average-color';
import RestaurantSettings from "./builder/RestaurantSettings";
import TemplateSelector from "./builder/TemplateSelector";
import MenuEditor from "./builder/MenuEditor";

export default function BuilderForm({ data, setData, onPublish, isPublishing, t }: any) {
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingImage, setUploadingImage] = useState<{ c: number; i: number } | null>(null);
  
  const [useAiAssistant, setUseAiAssistant] = useState(true);

  const updateField = (field: string, value: any) => {
    setData((prev: any) => ({ ...prev, [field]: value }));
  };

  // 🚀 التعديل هون: القسم الجديد صار ينزل معاه (items) فيها وجبة واحدة فاضية جاهزة للتعبئة
  const addCategory = () => setData((prev: any) => ({ 
    ...prev, 
    categories: [...prev.categories, { 
      title: '', 
      items: [{ name: '', price: '', description: '', image: '' }] 
    }] 
  }));
  
  const addItem = (categoryIndex: number) => setData((prev: any) => {
    const newCats = JSON.parse(JSON.stringify(prev.categories));
    newCats[categoryIndex].items.push({ name: '', price: '', description: '', image: '' });
    return { ...prev, categories: newCats };
  });

  const removeCategory = (cIdx: number) => setData((prev: any) => ({ ...prev, categories: prev.categories.filter((_: any, idx: number) => idx !== cIdx) }));
  
  const removeItem = (cIdx: number, iIdx: number) => setData((prev: any) => {
    const newCats = JSON.parse(JSON.stringify(prev.categories));
    newCats[cIdx].items = newCats[cIdx].items.filter((_: any, idx: number) => idx !== iIdx);
    return { ...prev, categories: newCats };
  });

  const handleFileUpload = async (e: any, type: 'logo' | 'item', cIdx?: number, iIdx?: number) => {
    const file = e.target.files[0];
    if (!file) return;

    if (type === 'logo') {
      setUploadingLogo(true);
      try {
        const fac = new FastAverageColor();
        const objectUrl = URL.createObjectURL(file);
        const color = await fac.getColorAsync(objectUrl);
        updateField('theme', { primary: color.hex, light: color.hex + '26' });
      } catch (err) { console.error("Color extraction failed", err); }
    } else if (cIdx !== undefined && iIdx !== undefined) {
      setUploadingImage({ c: cIdx, i: iIdx });
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_PRESET || "");

    try {
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST", body: formData,
      });
      const uploadedData = await res.json();
      
      if (uploadedData.secure_url) {
        if (type === 'logo') {
          updateField('logo', uploadedData.secure_url);
          setUploadingLogo(false);
        } else if (cIdx !== undefined && iIdx !== undefined) {
          
          setData((prev: any) => {
            const newCats = JSON.parse(JSON.stringify(prev.categories));
            newCats[cIdx].items[iIdx].image = uploadedData.secure_url;
            return { ...prev, categories: newCats };
          });

          if (useAiAssistant) {
            try {
              const aiRes = await fetch('/api/ai/suggest', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ imageUrl: uploadedData.secure_url })
              });
              
              const aiData = await aiRes.json();
              
              if (aiData.success && aiData.data) {
                const { name, description } = aiData.data;
                const finalName = name || '';
                const finalDesc = description || '';
                
                setUploadingImage(null);

                let currentName = "";
                let currentDesc = "";
                let index = 0;
                const maxLength = Math.max(finalName.length, finalDesc.length);

                const typeInterval = setInterval(() => {
                  if (index < maxLength) {
                    if (index < finalName.length) currentName += finalName[index];
                    if (index < finalDesc.length) currentDesc += finalDesc[index];

                    setData((prev: any) => {
                      const newCats = JSON.parse(JSON.stringify(prev.categories));
                      newCats[cIdx].items[iIdx].name = currentName;
                      newCats[cIdx].items[iIdx].description = currentDesc;
                      return { ...prev, categories: newCats };
                    });
                    
                    index++;
                  } else {
                    clearInterval(typeInterval);
                  }
                }, 30);

              } else {
                setUploadingImage(null);
              }
            } catch (aiErr) {
              console.error("AI Suggestion failed", aiErr);
              setUploadingImage(null);
            }
          } else {
            setUploadingImage(null);
          }
        }
      } else {
         if (type === 'logo') setUploadingLogo(false);
         if (type === 'item') setUploadingImage(null);
      }
    } catch (err) { 
      console.error("Upload failed", err); 
      if (type === 'logo') setUploadingLogo(false);
      if (type === 'item') setUploadingImage(null);
    }
  };

  return (
    <div className="space-y-8 font-sans pb-24">
      <RestaurantSettings data={data} updateField={updateField} handleFileUpload={handleFileUpload} uploadingLogo={uploadingLogo} t={t} />
      <TemplateSelector template={data.template} updateField={updateField} t={t} />
      
      <MenuEditor 
        data={data} 
        updateField={updateField} 
        addCategory={addCategory} 
        removeCategory={removeCategory} 
        addItem={addItem} 
        removeItem={removeItem} 
        handleFileUpload={handleFileUpload} 
        uploadingImage={uploadingImage}
        useAiAssistant={useAiAssistant}
        setUseAiAssistant={setUseAiAssistant}
        t={t} 
      />

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-[#eee9df] z-50">
        <div className="max-w-2xl mx-auto">
          <button onClick={onPublish} disabled={isPublishing} className="w-full bg-[#203c25] text-[#fdfbf7] font-bold py-4 rounded-2xl text-xl hover:bg-[#152718] disabled:opacity-50 shadow-xl shadow-black/10 transition-transform active:scale-95 flex items-center justify-center gap-2">
            {isPublishing ? t.publishingBtn : t.publishBtn}
          </button>
        </div>
      </div>
    </div>
  );
}