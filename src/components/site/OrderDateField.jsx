import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { formatTanggal } from "@/lib/site";

export default function OrderDateField({ label, value, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B4A3F]">{label}</span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className={cn(
              "mt-2 flex w-full items-center justify-between border border-[#EAD8C0] bg-white px-4 py-3 text-left text-[13px] transition focus:border-[#C5A059]",
              value ? "text-[#3E2723]" : "text-[#3E2723]/45"
            )}
          >
            {value ? formatTanggal(value) : "Pilih tanggal"}
            <CalendarDays className="h-4 w-4 text-[#9A6B2F]" aria-hidden="true" />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto border-[#EAD8C0] bg-white p-0">
          <Calendar
            mode="single"
            selected={value}
            onSelect={(date) => {
              onChange(date);
              setOpen(false);
            }}
            disabled={{ before: new Date() }}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}