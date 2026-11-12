import { Sparkles, Wheat, Gift } from "lucide-react";
import Reveal from "@/components/site/Reveal";

const VALUES = [
  {
    icon: Sparkles,
    title: "Little Bakes",
    copy: "Hal-hal kecil dapat membawa kebahagiaan: menikmati sepotong kue di sela kesibukan atau saat bersantai.",
  },
  {
    icon: Wheat,
    title: "Made with Care",
    copy: "Perhatian pada rasa, tekstur, dan detail menjadikan setiap sajian terasa lebih istimewa.",
  },
  {
    icon: Gift,
    title: "Lovely Moments",
    copy: "Berbagi kue dapat menjadi cara sederhana untuk menunjukkan perhatian dan menciptakan kenangan.",
  },
];

export default function Values() {
  return (
    <section className="bg-[#FDFBF7] pb-20 md:pb-28">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="mb-10 text-center md:mb-12">
          <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#9A6B2F] md:text-[10px]">Our Philosophy</p>
          <h2 className="font-display mt-3 text-[clamp(1.8rem,1.3rem_+_2vw,2.6rem)] text-[#3E2723]">Little Bakes, Lovely Moments</h2>
          <p className="mx-auto mt-3 max-w-[520px] text-[13px] leading-relaxed text-[#3E2723]/65">Makna di balik tagline RAFLINE BAKERY: kebahagiaan sederhana, perhatian dalam setiap sajian, dan momen indah bersama.</p>
        </div>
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