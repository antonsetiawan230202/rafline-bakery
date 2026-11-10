import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { waLink } from "@/lib/site";

export default function ProductCard({ product }) {
  return (
    <article className="group flex h-full flex-col border border-[#EAD8C0] bg-white transition-colors duration-500 hover:border-[#C5A059]">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#EAD8C0]">
        <Image
          src={product.image}
          alt={product.imageAlt}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
          fittingType="fill"
        />
        <span className="absolute left-4 top-4 bg-[#FDFBF7]/92 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.24em] text-[#3E2723]">
          {product.kicker}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="font-display text-[26px] leading-tight text-[#3E2723] md:text-[28px]">{product.name}</h3>
        <p className="mt-3 text-[13.5px] leading-relaxed text-[#3E2723]/70">{product.description}</p>

        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
          {product.notes.map((note) => (
            <li key={note} className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#6B4A3F]">
              <span className="h-1 w-1 rotate-45 bg-[#C5A059]" aria-hidden="true" />
              {note}
            </li>
          ))}
        </ul>

        <a
          href={waLink(`Halo RAFLINE BAKERY, saya ingin memesan ${product.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-2 border-t border-[#EAD8C0] pt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3E2723] transition-colors hover:text-[#9A6B2F]"
        >
          Pesan via WhatsApp
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}