"use client";

export default function Footer({ t }: any) {
  return (
    <footer className="w-full bg-[#1a301e] text-[#d8cbb8] py-8 text-center border-t border-[#122215]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-bold text-sm sm:text-base">{t.footerRights}</p>
        
        {/* 🚀 تم استبدال النص والسمايلي بصورة اللوجو الخاص بك */}
        <div className="flex items-center justify-center">
          <img 
            src="/logo.png" 
            alt="MenuBuilder Logo" 
            className="h-8 md:h-10 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity" 
          />
        </div>
      </div>
    </footer>
  );
}