import { Camera } from "lucide-react";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

export default function PhotoFrame({ src, alt, caption, slotLabel, className, fittingType = "fill" }) {
  return (
    <div className={cn("relative overflow-hidden bg-[#F1E5D2]", className)}>
      {src ? (
        <Image src={src} alt={alt} className="h-full w-full" fittingType={fittingType} />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-[#D9C3A0] px-3 text-center">
          <Camera className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
          <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-[#9A6B2F]">Foto menyusul</span>
          {slotLabel && <span className="font-display text-[12px] leading-tight text-[#3E2723]/60">{slotLabel}</span>}
        </div>
      )}

      {caption && (
        <span className="absolute bottom-3 left-3 bg-[#FDFBF7]/92 px-2.5 py-1 text-[8.5px] font-medium uppercase tracking-[0.18em] text-[#3E2723]">
          {caption}
        </span>
      )}
    </div>
  );
}