import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { base44 } from "@/api/base44Client";
import PhotoDropSlot from "@/components/admin/PhotoDropSlot";
import { PHOTO_SLOTS } from "@/lib/photos";

export default function AdminPhotos() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(null);

  const load = useCallback(async () => {
    const result = await base44.entities.ProductPhoto.list();
    const items = Array.isArray(result) ? result : result?.items || [];
    setRecords(items);
    setLoading(false);
  }, []);

  useEffect(() => {
    load().catch(() => setLoading(false));
    base44.auth
      .me()
      .then((me) => setIsAdmin(me?.role === "admin"))
      .catch(() => setIsAdmin(false));
  }, [load]);

  if (isAdmin === false) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FDFBF7] px-6">
        <div className="max-w-[420px] text-center">
          <h1 className="font-display text-[28px] text-[#3E2723]">Khusus admin</h1>
          <p className="mt-3 text-[13px] leading-relaxed text-[#3E2723]/70">
            Panel unggah foto hanya dapat dibuka oleh admin RAFLINE BAKERY.
          </p>
          <Link to="/" className="mt-6 inline-block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A6B2F] underline underline-offset-4">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <div className="mx-auto w-full max-w-[1100px] px-5 py-12 md:px-8 md:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B4A3F] transition-colors hover:text-[#9A6B2F]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Kembali ke beranda
        </Link>

        <p className="mt-8 text-[9px] font-medium uppercase tracking-[0.34em] text-[#9A6B2F] md:text-[10px]">Panel Foto</p>
        <h1 className="font-display mt-3 text-[clamp(1.9rem,1.4rem_+_2vw,2.9rem)] leading-[1.1] text-[#3E2723]">
          Unggah foto produk
        </h1>
        <p className="mt-4 max-w-[620px] text-[13.5px] leading-relaxed text-[#3E2723]/70">
          Setiap slot di bawah ini muncul langsung di bagian katalog. Cukup seret foto ke kotaknya atau pilih dari
          perangkat. Foto disimpan publik — siapa pun yang memiliki tautannya dapat membuka foto.
        </p>

        {loading ? (
          <p className="mt-12 text-[13px] text-[#3E2723]/60">Memuat slot foto…</p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PHOTO_SLOTS.map((item) => (
              <PhotoDropSlot
                key={item.slot}
                slot={item.slot}
                group={item.group}
                label={item.label}
                record={records.find((row) => row.slot === item.slot)}
                onReload={load}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}