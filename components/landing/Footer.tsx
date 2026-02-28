"use client";

export default function Footer({ t }: any) {
  return (
    <footer className="w-full bg-[#1a301e] text-[#d8cbb8] py-8 text-center border-t border-[#122215]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-bold text-sm sm:text-base">{t.footerRights}</p>
        <div className="font-black text-xl tracking-tighter opacity-80 flex items-center gap-2">
          <span className="text-2xl">🍽️</span> MenuBuilder
        </div>
      </div>
    </footer>
  );
}