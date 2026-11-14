import { ArrowUpRight } from "lucide-react";
import PhotoFrame from "@/components/site/PhotoFrame";

export default function RollCard({ product, photos }) {
  return (
    <article className="group flex h-full flex-col border border-[#EAD8C0] bg-white transition-colors duration-500 hover:border-[#C5A059]">
      <div className="grid grid-cols-2 gap-px bg-[#EAD8C0]">
        {product.photos.map((photo) => (
          <PhotoFrame
            key={photo.slot}
            src={photos[photo.slot]}
            alt={`${product.name} ${photo.caption}`}
            caption={photo.caption}
            className="aspect-[4/5]"
          />
        ))}
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <span className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#9A6B2F]">{product.kicker}</span>
        <h3 className="font-display mt-3 text-[26px] leading-tight text-[#3E2723] md:text-[30px]">{product.name}</h3>
        <p className="mt-3 text-[13.5px] leading-relaxed text-[#3E2723]/70">{product.description}</p>

        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
          {product.options.map((option) => (
            <li key={option} className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#6B4A3F]">
              <span className="h-1 w-1 rotate-45 bg-[#C5A059]" aria-hidden="true" />
              {option}
            </li>
          ))}
        </ul>

        <a
          href="#pesan"
          className="mt-auto inline-flex items-center gap-2 border-t border-[#EAD8C0] pt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3E2723] transition-colors hover:text-[#9A6B2F] md:mt-7"
        >
          Pilih untuk dipesan
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}