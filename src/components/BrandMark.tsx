import { useState } from "react";

const marks: Readonly<Record<string, string>> = {
  "Silence Laboratories": "silence.webp",
  "Zluri": "zluri.webp",
  "Google Summer of Code · Open Science Labs": "gsoc.webp",
  "ETHIndia Fellowship": "ethindia.webp",
  "Specter Solutions": "specter.webp",
  "Summer of Bitcoin": "sobi.webp",
  "Birla Institute of Technology and Sciences, Pilani, Goa": "bits.webp",
  "Werkly": "werkly.svg",
  "AP3 Protocol": "ap3.webp",
};

export function BrandMark({ name, large = false }: { name: string; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  const asset = marks[name];
  const size = large ? 56 : 40;
  if (!asset || failed) return null;
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/brands/${asset}`}
      alt=""
      width={size}
      height={size}
      decoding="async"
      onError={() => setFailed(true)}
      className="shrink-0 rounded-lg border border-border bg-white object-contain p-1.5"
    />
  );
}
