"use client";

import { useState } from "react";
import {
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  Sparkles, // 🚀 الأيقونة الجديدة للـ Value Proposition
  Headset,
  MessageCircleMore,
  PencilLine,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";
import { translations } from "../../lib/translations";

type Lang = "ar" | "he" | "en";

type Props = {
  lang: Lang;
  direction: "rtl" | "ltr";
};

const iconMap = {
  cancelAnytime: ShieldCheck,
  whatsappSupport: MessageCircleMore,
  usedByRestaurants: UtensilsCrossed,
  securePayment: BadgeCheck,
  stopSubscription: ShieldCheck,
  valueProposition: Sparkles, // 🚀 ربطنا الـ Key الجديد بالأيقونة
  editAfterPublishing: PencilLine,
} as const;

export default function TrustFaqContactSection({ lang, direction }: Props) {
  const t = translations[lang];
  const section = t.trustSection;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const trustItems = [
    { key: "cancelAnytime", ...section.cards.cancelAnytime },
    { key: "whatsappSupport", ...section.cards.whatsappSupport },
    { key: "securePayment", ...section.cards.securePayment },
    { key: "usedByRestaurants", ...section.cards.usedByRestaurants },
  ] as const;

  const faqItems = [
    { key: "stopSubscription", ...section.faq.stopSubscription },
    { key: "valueProposition", ...section.faq.valueProposition }, // 🚀 الـ Key الجديد
    { key: "editAfterPublishing", ...section.faq.editAfterPublishing },
  ] as const;

  const cardClass =
    "rounded-[30px] border border-[#e8dfd0] bg-[#fffdf9] shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-200 hover:-translate-y-1";

  return (
    <section
      dir={direction}
      className="w-full bg-gradient-to-b from-[#fcfaf5] via-white to-[#fcfaf5] py-16 md:py-20"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-[#1f2a1f] leading-[1.15]">
            {section.title}
          </h2>

          <p className="mt-5 text-[15px] md:text-lg leading-8 text-[#6a655b] max-w-2xl mx-auto">
            {section.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = iconMap[item.key];
            return (
              <div
                key={item.key}
                className={`${cardClass} min-h-[220px] px-6 py-8 flex flex-col items-center text-center`}
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#203c25] text-white shadow-[0_8px_18px_rgba(32,60,37,0.18)]">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="text-xl font-extrabold text-[#1f2a1f] leading-tight">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-[240px] text-sm leading-7 text-[#6b675d]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className={`${cardClass} p-6 md:p-8`}>
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2ede2] text-[#203c25]">
              <CircleHelp className="h-6 w-6" />
            </div>

            <div className="text-start">
              <h3 className="text-2xl font-black text-[#1f2a1f]">
                {section.faqTitle}
              </h3>
              <p className="text-sm text-[#6b675d]">{section.faqSubtitle}</p>
            </div>
          </div>

          <div className="space-y-3">
            {faqItems.map((item, index) => {
              const Icon = iconMap[item.key];
              const isOpen = openIndex === index;

              return (
                <div
                  key={item.key}
                  className="overflow-hidden rounded-2xl border border-[#ebe5d7] bg-white"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex((prev) => (prev === index ? null : index))
                    }
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-start"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f6f1e7] text-[#203c25]">
                        <Icon className="h-5 w-5" />
                      </div>

                      <span className="text-sm font-semibold text-[#1f2a1f] md:text-base">
                        {item.q}
                      </span>
                    </div>

                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-[#6b675d]" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-[#6b675d]" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#f0eadf] px-4 py-4 text-sm leading-7 text-[#6b675d] text-start">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-dashed border-[#ddd3c0] bg-[#fcfaf5] p-4">
            <div className="flex items-start gap-3">
              <Headset className="mt-0.5 h-5 w-5 text-[#203c25]" />
              <p className="text-sm leading-7 text-[#5f5a4f] text-start">
                {section.supportNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}