"use client";
import React from 'react';

export interface FloatingImageProps {
  src: string;
  alt: string;
  className: string;
}

export interface FloatingFoodHeroProps {
  title: string;
  description: string;
  images: FloatingImageProps[];
  className?: string;
}

const Swirls = () => (
  <>
    <svg
      className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 text-[#203c25]/10"
      width="600"
      height="600"
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M515.266 181.33C377.943 51.564 128.537 136.256 50.8123 293.565C-26.9127 450.874 125.728 600 125.728 600"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
    <svg
      className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 text-[#203c25]/10"
      width="700"
      height="700"
      viewBox="0 0 700 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M26.8838 528.274C193.934 689.816 480.051 637.218 594.397 451.983C708.742 266.748 543.953 2.22235 543.953 2.22235"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  </>
);

export function FloatingFoodHero({
  title,
  description,
  images,
  className,
}: FloatingFoodHeroProps) {
  return (
    <section
      // 🚀 زدنا الطول عالموبايل (min-h-[85vh]) وعملنا مساحة سفلية ضخمة (pb-48) عشان الصور تسبح فيها براحتها بدون ما تخبط بالنص
      className={`relative w-full min-h-[85vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#fdfbf7] pt-10 pb-48 md:py-32 ${className || ''}`}
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Swirls />
      </div>
      
      {/* صور الأكل الطافية */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {images.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            className={`absolute object-contain ${image.className || ''}`}
            style={{ animationDelay: `${index * 300}ms` }}
          />
        ))}
      </div>

      {/* النصوص */}
      <div className="relative z-20 container mx-auto px-4 text-center max-w-2xl mt-12 md:mt-0">
        <h1 className="text-4xl font-black tracking-tight text-[#203c25] sm:text-5xl md:text-6xl drop-shadow-sm">
          {title}
        </h1>
        <p className="mt-6 text-lg md:text-xl leading-8 text-gray-700 font-bold">
          {description}
        </p>
      </div>
    </section>
  );
}