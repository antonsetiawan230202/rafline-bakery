import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { IMAGES, NAV_LINKS, waLink } from "@/lib/site";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-[#EAD8C0] bg-[#FDFBF7]/95 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between px-5 md:px-8">
        <a href="#top" className="group flex items-center gap-3 md:gap-4">
          <Image
            src={IMAGES.logo}
            alt="Logo RAFLINE BAKERY"
            className="h-14 w-14 object-contain mix-blend-multiply md:h-[4.5rem] md:w-[4.5rem]"
            fittingType="fit"
          />
          <span className="flex flex-col leading-[0.88]">
            <span className="font-display text-[1.65rem] italic font-semibold tracking-[-0.035em] text-[#3E2723] md:text-[2rem]">Rafline</span>
            <span className="mt-1.5 font-display text-[0.78rem] italic tracking-[0.12em] text-[#9A6B2F] md:text-sm">Bakery</span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#3E2723]/75 transition-colors hover:text-[#9A6B2F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 border border-[#3E2723] bg-[#C5A059] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A1B18] transition-colors hover:bg-[#3E2723] hover:text-[#FDFBF7] sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Pesan
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#EAD8C0] text-[#3E2723] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#EAD8C0] bg-[#FDFBF7] px-5 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#EAD8C0]/70 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#3E2723]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 border border-[#3E2723] bg-[#C5A059] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A1B18]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Pesan via WhatsApp
            </a>

          </nav>
        </div>
      )}
    </header>
  );
}