import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMAGES, waLink } from "@/lib/site";

const HEADLINE = "Rasa yang tinggal di ingatan";

function renderLetters(text) {
  let index = 0;
  return Array.from(text).map((char, key) => {
    if (char === " ") return <span key={key}> </span>;
    const i = index++;
    return (
      <span key={key} className="rk-letter" style={{ "--rk-i": i }}>
        {char}
      </span>
    );
  });
}

const photos = [
  { src: IMAGES.heroChoco, alt: "Potongan Choco Crunch Roll Cake dengan krim cokelat dan crunch", className: "rk-p1" },
  { src: IMAGES.heroBrownie, alt: "Fudgy brownies bertumpuk dengan taburan bubuk kakao", className: "rk-p2" },
  { src: IMAGES.heroCheese, alt: "Potongan Cheese Butter Cream Roll Cake dengan keju creamy", className: "rk-p3" },
];

export default function Hero() {
  return (
    <section id="top" aria-label="Perkenalan RAFLINE BAKERY" className="relative overflow-hidden bg-[#FDFBF7] pt-24 md:pt-28">
      <style>{`
        @keyframes rk-rise { from { opacity: 0; transform: translateY(1.4rem); } to { opacity: 1; transform: translateY(0); } }
        @keyframes rk-rise-photo { from { opacity: 0; transform: translateY(2.5rem); } to { opacity: 1; transform: translateY(0); } }
        @keyframes rk-letter { 0%, 16%, 100% { color: #3E2723; } 8% { color: #9A6B2F; } }
        .rk-title, .rk-sub, .rk-cta { opacity: 0; animation: rk-rise .7s cubic-bezier(.2,.7,.2,1) forwards; }
        .rk-title { animation-delay: .05s; }
        .rk-sub { animation-delay: .18s; }
        .rk-cta { animation-delay: .3s; }
        .rk-frame { opacity: 0; animation: rk-rise-photo .8s cubic-bezier(.2,.7,.2,1) forwards; }
        .rk-p1 .rk-frame { animation-delay: .42s; }
        .rk-p2 .rk-frame { animation-delay: .54s; }
        .rk-p3 .rk-frame { animation-delay: .66s; }
        .rk-letter { animation: rk-letter 4.5s linear infinite; animation-delay: calc(var(--rk-i, 0) * 0.09s); }
        @media (prefers-reduced-motion: reduce) {
          .rk-title, .rk-sub, .rk-cta, .rk-frame { opacity: 1; animation: none; }
          .rk-letter { animation: none; color: #3E2723; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="flex flex-col items-center pt-12 text-center md:pt-20">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#C5A059]" aria-hidden="true" />
            <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#9A6B2F] md:text-[10px]">
              Choco Crunch · Cheese Butter Cream · Fudgy Brownies
            </p>
            <span className="h-px w-8 bg-[#C5A059]" aria-hidden="true" />
          </div>

          <h1 className="rk-title font-display mt-6 max-w-[900px] text-[clamp(2.5rem,1.6rem_+_4.6vw,4.375rem)] font-normal leading-[1.1] tracking-[-0.01em] text-[#3E2723]">
            {renderLetters(HEADLINE)}
          </h1>

          <p className="rk-sub mt-6 max-w-[440px] text-[15px] leading-[1.7] text-[#3E2723]/80 md:text-base">
            Roll cake lembut dan fudgy brownies dengan bahan pilihan — dibuat untuk momen keluarga, perayaan kecil, dan
            hadiah untuk orang tersayang.
          </p>

          <a
            href={waLink("Halo RAFLINE BAKERY, saya ingin memesan produknya.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rk-cta group mt-8 inline-flex h-[42px] items-stretch overflow-hidden rounded-sm border border-[#3E2723] bg-[#C5A059] text-[#2A1B18] transition-colors duration-300 hover:border-[#3E2723] hover:bg-[#3E2723] hover:text-[#FDFBF7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2723]"
          >
            <span className="inline-flex items-center px-5 text-[11px] font-semibold uppercase tracking-[0.2em]">
              Pesan Sekarang
            </span>
            <span className="w-px self-stretch bg-current opacity-40 transition-opacity group-hover:opacity-70" aria-hidden="true" />
            <span className="inline-flex w-[42px] items-center justify-center" aria-hidden="true">
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>

        <div className="mt-10 grid h-[clamp(210px,34vw,476px)] grid-cols-3 gap-2 overflow-hidden md:mt-14 md:gap-4">
          {photos.map((photo, index) => (
            <div key={photo.src} className={`${photo.className} relative min-w-0`}>
              <div
                className={`absolute inset-x-0 h-[calc(100%_+_clamp(40px,9vw,130px))] ${
                  index === 1 ? "top-[clamp(0px,4vw,56px)]" : "top-0"
                }`}
              >
                <figure className="rk-frame h-full w-full overflow-hidden rounded-t-[10px] bg-[#2A1B18] md:rounded-t-[14px]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover object-top"
                    fittingType="fill"
                  />
                </figure>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}