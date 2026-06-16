import Link from "next/link";
import { extLabel } from "@/lib/format";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between px-6 py-5 sm:px-10">
      <Link href="/" className="group flex items-center gap-2.5">
        <span className="size-3 rounded-full bg-accent transition-transform group-hover:scale-125" />
        <span className="font-display text-2xl tracking-tight">sharei</span>
      </Link>
      <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft/70">
        Direct download
      </span>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="px-6 py-6 text-center sm:px-10">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft/70">
        sharei · lightweight file drop
      </p>
    </footer>
  );
}

/** Document-style badge showing a file's extension. */
export function FileBadge({ name }: { name: string }) {
  return (
    <div className="relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-ink text-paper shadow-[0_14px_34px_-14px_rgba(23,20,13,0.6)]">
      <span className="absolute right-0 top-0 size-6 rounded-bl-xl bg-paper/15" />
      <span className="px-1 font-mono text-[0.72rem] font-semibold tracking-widest">
        {extLabel(name)}
      </span>
    </div>
  );
}
