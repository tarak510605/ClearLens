import { cn } from "@/lib/utils";

/** Google Photos pinwheel mark, rebuilt as clean SVG. */
export function PhotosLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-7 w-7", className)} aria-hidden>
      <path d="M20 4a8 8 0 0 1 8 8v8h-8V4Z" fill="#fbbc04" />
      <path d="M36 20a8 8 0 0 1-8 8h-8v-8h16Z" fill="#ea4335" />
      <path d="M20 36a8 8 0 0 1-8-8v-8h8v16Z" fill="#4285f4" />
      <path d="M4 20a8 8 0 0 1 8-8h8v8H4Z" fill="#34a853" />
    </svg>
  );
}

/** ClearLens mark — an aperture/lens formed from the four Google colors. */
export function ClearLensLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-7 w-7", className)} aria-hidden>
      <circle cx="20" cy="20" r="15" fill="none" stroke="#e8eaed" strokeWidth="2" />
      <path d="M20 5a15 15 0 0 1 13 7.5L20 20Z" fill="#4285f4" />
      <path d="M33 12.5A15 15 0 0 1 33 27.5L20 20Z" fill="#ea4335" />
      <path d="M33 27.5A15 15 0 0 1 7 27.5L20 20Z" fill="#fbbc04" />
      <path d="M7 27.5a15 15 0 0 1 0-15L20 20Z" fill="#34a853" />
      <circle cx="20" cy="20" r="5.5" fill="#fff" />
      <circle cx="20" cy="20" r="3" fill="#202124" />
    </svg>
  );
}

export function ClearLensWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <ClearLensLogo />
      <span className="text-lg font-semibold tracking-tight text-ink-900">
        Clear<span className="text-google-blue">Lens</span>
      </span>
    </span>
  );
}
