"use client";
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation'; // استخدام آمن جداً للإصدار 15
import ClassicTemplate from '@/components/templates/ClassicTemplate';
import AccordionTemplate from '@/components/templates/AccordionTemplate';
import StoryTemplate from '@/components/templates/StoryTemplate';

export default function MenuViewerPage() {
  const params = useParams();
  const id = params?.id as string;
  
  const [menu, setMenu] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    const fetchMenu = async () => {
      try {
        const res = await fetch(`/api/menus/${id}`);
        const data = await res.json();
        if (data.success) {
          setMenu(data.menu);
        } else {
          setError('هذا المنيو غير موجود أو تم حذفه 😕');
        }
      } catch (err) {
        setError('فشل الاتصال بالخادم، يرجى المحاولة لاحقاً');
      }
      setLoading(false);
    };
    fetchMenu();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfbf7] font-black text-2xl text-[#203c25] animate-pulse">
        جاري تحضير المنيو... 🍽️
      </div>
    );
  }

  if (error || !menu) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdfbf7]">
        <span className="text-6xl mb-4">😕</span>
        <h1 className="font-black text-2xl text-[#203c25]">{error}</h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fdfbf7] font-sans selection:bg-[#d8cbb8]">
      {/* عرض القالب بناءً على اختيار صاحب المطعم */}
      {menu.template === 'classic' && <ClassicTemplate menu={menu} theme={menu.theme} setSelectedItem={() => {}} />}
      {menu.template === 'accordion' && <AccordionTemplate menu={menu} theme={menu.theme} setSelectedItem={() => {}} />}
      {menu.template === 'story' && <StoryTemplate menu={menu} theme={menu.theme} setSelectedItem={() => {}} />}
    </main>
  );
}