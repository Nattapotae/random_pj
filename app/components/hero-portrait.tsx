"use client";

import Image from "next/image";
import { useState } from "react";
import type { Hero } from "@/lib/randomizer";

export function HeroPortrait({ hero }: { hero: Hero }) {
  const [failedImage, setFailedImage] = useState<string>();
  const source = hero.image && failedImage !== hero.image ? hero.image : "/hero-placeholder.svg";

  return <Image
    src={source}
    alt={`รูปฮีโร่ ${hero.name}`}
    width={64}
    height={64}
    unoptimized
    onError={() => setFailedImage(hero.image)}
    className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 bg-slate-100 object-cover"
  />;
}
