"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Tag } from "lucide-react";
import type { Photo } from "@/types";
import { cn } from "@/lib/utils";

export function PhotoTile({ photo, index = 0 }: { photo: Photo; index?: number }) {
  const [loaded, setLoaded] = useState(false);
  // Topic-relevant image matched to the tile's heading, stable per photo via `lock`.
  const lock = photo.id.replace(/\D/g, "") || "1";
  const src = `https://loremflickr.com/500/500/${photo.keyword}?lock=${lock}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.02 }}
      className="group relative aspect-square overflow-hidden rounded-2xl bg-surface-muted"
    >
      {/* Gradient placeholder shown until the image loads */}
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-500",
          loaded ? "opacity-0" : "opacity-100 skeleton",
        )}
        style={{
          background: `linear-gradient(135deg, hsl(${photo.hue} 60% 68%), hsl(${
            (photo.hue + 40) % 360
          } 62% 55%))`,
        }}
      />
      <img
        src={src}
        alt={photo.label}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-105",
          loaded ? "opacity-100" : "opacity-0",
        )}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="truncate text-xs font-semibold text-white drop-shadow">{photo.label}</p>
        {photo.aiTag && (
          <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-ink-700 backdrop-blur">
            <Tag className="h-2.5 w-2.5" />
            {photo.aiTag}
          </span>
        )}
      </div>
    </motion.div>
  );
}
