import Link from "next/link";
import { ClearLensLogo } from "@/components/brand/logos";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
      <ClearLensLogo className="h-12 w-12" />
      <h1 className="mt-6 text-4xl font-semibold tracking-tight text-ink-900">Page not found</h1>
      <p className="mt-2 max-w-md text-ink-500">
        We couldn’t find that screen. Let’s get you back to a clear view.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/dashboard"
          className="rounded-full bg-google-blue px-6 py-3 text-sm font-medium text-white shadow-soft transition-colors hover:bg-google-blueDark"
        >
          Open ClearLens
        </Link>
        <Link
          href="/photos"
          className="rounded-full border border-ink-100 bg-white px-6 py-3 text-sm font-medium text-ink-700 transition-colors hover:bg-surface-soft"
        >
          Go to Photos
        </Link>
      </div>
    </div>
  );
}
