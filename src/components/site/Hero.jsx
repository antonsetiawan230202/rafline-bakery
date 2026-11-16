const HEADLINE = "Rasa yang tinggal di ingatan";

function renderLetters(text) {
  let index = 0;
  return Array.from(text).map((char, key) => {
    if (char === " ") return <span key={key}> </span>;
    const i = index++;
    return (
      <span key={key} className="rk-letter" style={{ "--rk-i": i }}>
        {char}
      </span>
    );
  });
}

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Perkenalan RAFLINE BAKERY"
      className="relative overflow-hidden bg-[#FDFBF7] pb-16 pt-24 md:pb-20 md:pt-28"
    >
      <style>{`
        @keyframes rk-rise { from { opacity: 0; transform: translateY(1.4rem); } to { opacity: 1; transform: translateY(0); } }
        @keyframes rk-letter { 0%, 16%, 100% { color: #3E2723; } 8% { color: #9A6B2F; } }
        .rk-title, .rk-sub { opacity: 0; animation: rk-rise .7s cubic-bezier(.2,.7,.2,1) forwards; }
        .rk-title { animation-delay: .05s; }
        .rk-sub { animation-delay: .18s; }
        .rk-letter { animation: rk-letter 4.5s linear infinite; animation-delay: calc(var(--rk-i, 0) * 0.09s); }
        @media (prefers-reduced-motion: reduce) {
          .rk-title, .rk-sub { opacity: 1; animation: none; }
          .rk-letter { animation: none; color: #3E2723; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8">
        <div className="flex flex-col items-center pt-6 text-center md:pt-10">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#C5A059]" aria-hidden="true" />
            <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-[#9A6B2F] md:text-[10px]">
              Choco Crunch · Cheese Butter Cream · Fudgy Brownies
            </p>
            <span className="h-px w-8 bg-[#C5A059]" aria-hidden="true" />
          </div>

          <h1 className="rk-title font-display mt-6 max-w-[900px] text-[clamp(2.5rem,1.6rem_+_4.6vw,4.375rem)] font-normal leading-[1.1] tracking-[-0.01em] text-[#3E2723]">
            {renderLetters(HEADLINE)}
          </h1>

          <p className="rk-sub mt-6 max-w-[480px] text-[15px] leading-[1.7] text-[#3E2723]/80 md:text-base">
            Roll cake lembut dan fudgy brownies dengan bahan pilihan — dibuat untuk momen keluarga, perayaan kecil, dan
            hadiah untuk orang tersayang.
          </p>
        </div>
      </div>
    </section>
  );
}