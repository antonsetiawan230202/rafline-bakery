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
    <section id="top" className="bg-[#FDFBF7] pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="mb-10 text-center md:mb-12">
          <h2 className="font-display text-[clamp(2.1rem,1.4rem_+_2.6vw,3.2rem)] leading-[1.1] text-[#3E2723]">Little Bakes, Lovely Moments</h2>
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