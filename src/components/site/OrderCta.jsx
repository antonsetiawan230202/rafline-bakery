import { MessageCircle } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { BRAND, waLink } from "@/lib/site";

const STEPS = [
  { no: "01", title: "Chat kami", copy: "Klik tombol WhatsApp, sampaikan produk yang ingin dipesan." },
  { no: "02", title: "Pilih & konfirmasi", copy: "Tentukan varian dan jumlah. Ketersediaan serta harga kami konfirmasi langsung." },
  { no: "03", title: "Atur jadwal", copy: "Sepakati waktu pengambilan atau pengiriman sesuai kesepakatan." },
];

export default function OrderCta() {
  return (
    <section id="pesan" className="border-t border-[#EAD8C0] bg-[#FAF6EE] py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="grid gap-10 border border-[#EAD8C0] bg-[#FDFBF7] p-6 md:grid-cols-[1fr_auto] md:items-center md:gap-16 md:p-14">
          <Reveal>
            <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#9A6B2F] md:text-[10px]">Cara Pesan</p>
            <h2 className="font-display mt-4 max-w-[520px] text-[clamp(1.9rem,1.3rem_+_2.2vw,3rem)] leading-[1.1] text-[#3E2723]">
              Pesan langsung, dibalas langsung.
            </h2>

            <ol className="mt-8 grid gap-6 sm:grid-cols-3 md:gap-8">
              {STEPS.map((step) => (
                <li key={step.no}>
                  <span className="font-display text-[13px] tracking-[0.2em] text-[#C5A059]">{step.no}</span>
                  <h3 className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3E2723]">{step.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#3E2723]/70">{step.copy}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={140} className="md:text-right">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 border border-[#3E2723] bg-[#C5A059] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2A1B18] transition-colors duration-300 hover:bg-[#3E2723] hover:text-[#FDFBF7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2723]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat WhatsApp
            </a>
            <p className="mt-4 text-[11px] tracking-[0.12em] text-[#3E2723]/60">+62 815-1747-3724</p>
            <p className="mt-1 max-w-[240px] text-[11px] leading-relaxed text-[#3E2723]/50 md:ml-auto">
              Ketersediaan dan harga dikonfirmasi langsung oleh {BRAND.name}.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}