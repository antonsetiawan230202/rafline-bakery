import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { IMAGES, BRAND } from "@/lib/site";

export default function Signature() {
  return (
    <section id="cerita" className="border-t border-[#EAD8C0] bg-[#FAF6EE] py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <Reveal className="relative">
          <div className="absolute -bottom-3 -left-3 hidden h-full w-full border border-[#C5A059]/60 md:block" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden bg-[#EAD8C0]">
            <Image
              src={IMAGES.craft}
              alt="Tangan memanggang menggulung sponge cake di atas kertas roti dengan taburan kakao"
              className="h-full w-full object-cover"
              fittingType="fill"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#9A6B2F] md:text-[10px]">Cerita Kami</p>
          <h2 className="font-display mt-4 text-[clamp(1.9rem,1.3rem_+_2.4vw,3rem)] leading-[1.1] text-[#3E2723]">
            Kualitas rasa dulu, selalu.
          </h2>
          <div className="mt-6 h-px w-16 bg-[#C5A059]" aria-hidden="true" />
          <div className="mt-6 space-y-4 text-[14px] leading-[1.8] text-[#3E2723]/75">
            <p>
              {BRAND.name} lahir dari satu obsesi sederhana: membuat kue yang rasanya benar-benar diingat. Bukan hanya
              cantik saat difoto, tapi juga lembut, pekat, dan pas di setiap suapan.
            </p>
            <p>
              Setiap batch dikerjakan dengan bahan pilihan dan takaran yang dijaga, dari krim yang diaduk sampai lapisan
              crunch yang memberi tekstur. Hasilnya roll cake dan brownies yang layak disajikan untuk keluarga sendiri,
              maupun untuk hadiah kepada relasi.
            </p>
            <p className="text-[#3E2723]/60 italic">
              “Untuk meja makan di rumah, untuk meja rapat, untuk orang yang ingin Anda buat tersenyum.”
            </p>
          </div>
          <p className="font-display mt-8 text-lg tracking-[0.18em] text-[#3E2723]">RAFLINE BAKERY</p>
        </Reveal>
      </div>
    </section>
  );
}