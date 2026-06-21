"use client";

import { ImageIcon } from "lucide-react";
import { useState } from "react";

export default function ProjectImage({
  src,
  alt,
  className,
  fallbackLabel,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`grid place-items-center bg-[#e8dfd1] p-5 text-center text-[#141414] ${className ?? ""}`}>
        <div>
          <ImageIcon className="mx-auto text-[#5b6844]" size={28} aria-hidden="true" />
          <p className="mt-3 text-xs font-black uppercase tracking-[0.14em]">
            {fallbackLabel ?? "Project image"}
          </p>
          <p className="mt-2 max-w-xs text-[10px] font-bold uppercase tracking-[0.08em] text-[#686861]">
            Add image at {src}
          </p>
        </div>
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}
