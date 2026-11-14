import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

export default function useProductPhotos() {
  const [photos, setPhotos] = useState({});

  useEffect(() => {
    let active = true;

    base44.entities.ProductPhoto.list()
      .then((result) => {
        if (!active) return;
        const items = Array.isArray(result) ? result : result?.items || [];
        const map = {};
        items.forEach((item) => {
          if (item.file_url) map[item.slot] = item.file_url;
        });
        setPhotos(map);
      })
      .catch(() => {
        // Foto belum tersedia: website tetap tampil dengan slot kosong.
      });

    return () => {
      active = false;
    };
  }, []);

  return photos;
}