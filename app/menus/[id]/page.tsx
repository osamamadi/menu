"use client";

import { useState, useEffect } from 'react';
import ClassicTemplate from '../../../components/templates/ClassicTemplate';
import AccordionTemplate from '../../../components/templates/AccordionTemplate';
import StoryTemplate from '../../../components/templates/StoryTemplate';

export default function PublicMenuPage({ params }: { params: Promise<{ id: string }> }) {
  const [menu, setMenu] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  useEffect(() => {
    async function fetchMenu() {
      const { id } = await params;
      try {
        const res = await fetch(`/api/menus/${id}`, { cache: 'no-store' });
        const data = await res.json();
        if (data.success) {
          setMenu(data.data);
        } else {
           window.location.href = '/404';
        }
      } catch (error) {
        console.error("Error fetching menu:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMenu();
  }, [params]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-xl font-bold text-gray-500 animate-pulse">جاري تحضير المنيو... ⏳</div>;
  if (!menu) return <div className="min-h-screen flex items-center justify-center text-xl font-bold text-red-500">المنيو غير موجود 😕</div>;

  const template = menu.template || 'classic';
  const theme = menu.theme || { primary: '#2563eb', light: '#eff6ff' };

  return (
    <>
      {/* النافذة المنبثقة للوجبات (مشتركة لكل القوالب) */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md transition-opacity" onClick={() => setSelectedItem(null)}>
          <div className="bg-white rounded-3xl overflow-hidden w-full max-w-sm shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="w-full aspect-square bg-gray-100 relative">
              <button onClick={() => setSelectedItem(null)} className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-md w-8 h-8 flex items-center justify-center rounded-full text-black hover:bg-gray-200 transition-colors shadow-sm font-bold text-sm">✕</button>
              {selectedItem.image ? (
                <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-300"><span className="text-5xl mb-2">🍽️</span></div>
              )}
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-900 leading-tight">{selectedItem.name}</h3>
                <div className="px-3 py-1 rounded-lg font-bold text-lg shrink-0 border" style={{ backgroundColor: theme.light, color: theme.primary, borderColor: theme.primary }}>
                  ₪{selectedItem.price}
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{selectedItem.description || "لا يوجد تفاصيل إضافية."}</p>
              <button onClick={() => setSelectedItem(null)} className="w-full bg-white border-2 hover:bg-gray-50 font-bold py-3 rounded-xl transition-all active:scale-95 text-sm" style={{ borderColor: theme.primary, color: theme.primary }}>إغلاق</button>
            </div>
          </div>
        </div>
      )}

      {/* الريندر الديناميكي للقوالب */}
      {template === 'classic' && <ClassicTemplate menu={menu} theme={theme} setSelectedItem={setSelectedItem} />}
      {template === 'accordion' && <AccordionTemplate menu={menu} theme={theme} setSelectedItem={setSelectedItem} />}
      {template === 'story' && <StoryTemplate menu={menu} theme={theme} setSelectedItem={setSelectedItem} />}
    </>
  );
}