import PhotoFrame from "@/components/site/PhotoFrame";

export default function SlicedRoll({ photos }) {
  return (
    <div className="grid gap-px border border-[#EAD8C0] bg-[#EAD8C0] md:grid-cols-[1.1fr_0.9fr]">
      <PhotoFrame
        src={photos["roll-potongan"]}
        alt="Roll cake dipotong menjadi 10 pcs"
        caption="Dipotong 10 pcs"
        slotLabel="Roll cake potongan"
        className="aspect-[16/10] md:aspect-auto md:min-h-[280px]"
      />

      <div className="flex flex-col justify-center bg-white p-7 md:p-10">
        <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#9A6B2F]">Pilihan penyajian</p>
        <h3 className="font-display mt-4 text-[26px] leading-tight text-[#3E2723] md:text-[32px]">
          Roll utuh, atau dipotong rapi menjadi 10 pcs
        </h3>
        <p className="mt-4 text-[13.5px] leading-relaxed text-[#3E2723]/70">
          Setiap roll cake bisa dipesan dalam bentuk utuh maupun sudah dipotong, sehingga lebih mudah disajikan saat
          dikirim sebagai hadiah atau untuk dinikmati bersama.
        </p>
        <p className="mt-5 inline-flex items-baseline gap-2 border-t border-[#EAD8C0] pt-4 text-[11px] uppercase tracking-[0.16em] text-[#6B4A3F]">
          Potong 10 pcs & kemasan individual
          <span className="text-[13px] font-semibold normal-case tracking-normal text-[#3E2723]">+Rp 5.000</span>
        </p>
      </div>
    </div>
  );
}