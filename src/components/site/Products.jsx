import { MessageCircle } from "lucide-react";
import RollCard from "@/components/site/RollCard";
import SlicedRoll from "@/components/site/SlicedRoll";
import BrowniesCard from "@/components/site/BrowniesCard";
import Reveal from "@/components/site/Reveal";
import useProductPhotos from "@/hooks/useProductPhotos";
import { PRODUCTS, waLink } from "@/lib/site";

export default function Products() {
  const photos = useProductPhotos();
  const rolls = PRODUCTS.filter((item) => item.type === "roll");
  const brownies = PRODUCTS.find((item) => item.type === "brownies");

  return (
    <section id="produk" className="border-t border-[#EAD8C0] bg-[#FDFBF7] py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-[560px]">
            <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#9A6B2F] md:text-[10px]">Katalog</p>
            <h2 className="font-display mt-4 text-[clamp(2rem,1.4rem_+_2.4vw,3.25rem)] leading-[1.08] text-[#3E2723]">
              Yang siap dipesan hari ini
            </h2>
          </Reveal>
          <Reveal delay={120} className="max-w-[380px]">
            <p className="text-[13.5px] leading-relaxed text-[#3E2723]/70">
              Dua roll cake dan brownies, dibuat dengan perhatian pada rasa, tekstur, dan detail.
            </p>
            <a
              href={waLink("Halo RAFLINE BAKERY, saya ingin bertanya ketersediaan produk hari ini.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3E2723] transition-colors hover:text-[#9A6B2F]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Cek ketersediaan hari ini
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-7">
          {rolls.map((product, index) => (
            <Reveal key={product.id} delay={index * 110} className="h-full">
              <RollCard product={product} photos={photos} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 md:mt-7">
          <SlicedRoll photos={photos} />
        </Reveal>

        <Reveal className="mt-6 md:mt-7">
          <BrowniesCard product={brownies} photos={photos} />
        </Reveal>
      </div>
    </section>
  );
}