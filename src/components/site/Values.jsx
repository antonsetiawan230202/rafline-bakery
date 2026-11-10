import { Sparkles, Wheat, Gift } from "lucide-react";
import Reveal from "@/components/site/Reveal";

const VALUES = [
  {
    icon: Sparkles,
    title: "Bahan pilihan",
    copy: "Cokelat, butter, dan keju dipilih untuk rasa yang pekat dan bersih, bukan sekadar manis.",
  },
  {
    icon: Wheat,
    title: "Batch kecil",
    copy: "Dibuat dalam jumlah terbatas supaya tekstur lembut dan kesegarannya tetap terjaga.",
  },
  {
    icon: Gift,
    title: "Siap jadi hadiah",
    copy: "Kemasan rapi dan elegan, cocok untuk keluarga, rekan kerja, maupun relasi bisnis.",
  },
];

export default function Values() {
  return (
    <section className="bg-[#FDFBF7] pb-20 md:pb-28">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="grid gap-10 border-t border-[#EAD8C0] pt-12 md:grid-cols-3 md:gap-12 md:pt-14">
          {VALUES.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 100}>
                <Icon className="h-5 w-5 text-[#9A6B2F]" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="font-display mt-4 text-[22px] text-[#3E2723]">{item.title}</h3>
                <p className="mt-2 max-w-[320px] text-[13px] leading-relaxed text-[#3E2723]/70">{item.copy}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}