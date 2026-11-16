import RollCard from "@/components/site/RollCard";
import SlicedRoll from "@/components/site/SlicedRoll";
import BrowniesCard from "@/components/site/BrowniesCard";
import Reveal from "@/components/site/Reveal";
import useProductPhotos from "@/hooks/useProductPhotos";
import { PRODUCTS } from "@/lib/site";

export default function Products() {
  const photos = useProductPhotos();
  const rolls = PRODUCTS.filter((item) => item.type === "roll");
  const brownies = PRODUCTS.find((item) => item.type === "brownies");

  return (
    <section id="produk" className="border-t border-[#EAD8C0] bg-[#FDFBF7] py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <Reveal className="max-w-[560px]">
          <p className="font-medium uppercase tracking-[0.34em] text-[#9A6B2F] text-lg md:text-lg">Katalog Produk</p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-7">
          {rolls.map((product, index) =>
          <Reveal key={product.id} delay={index * 110} className="h-full">
              <RollCard product={product} photos={photos} />
            </Reveal>
          )}
        </div>

        <Reveal className="mt-6 md:mt-7">
          <SlicedRoll photos={photos} />
        </Reveal>

        <Reveal className="mt-6 md:mt-7">
          <BrowniesCard product={brownies} photos={photos} />
        </Reveal>
      </div>
    </section>);

}