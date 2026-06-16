import { SiteHeader, SiteFooter, FileBadge } from "@/components/site";
import { featuredFile } from "@/lib/file-config";
import { formatBytes, typeLabel } from "@/lib/format";

export default function Home() {
  const file = featuredFile;

  return (
    <main className="relative z-10 flex min-h-dvh flex-col">
      <SiteHeader />
      <section className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="rise w-full max-w-md rounded-[2rem] border border-line bg-[#fffdf7] p-8 text-center shadow-[0_30px_80px_-40px_rgba(23,20,13,0.45)] sm:p-10">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent">
            Ready to download
          </p>

          <div className="mt-6 flex justify-center">
            <FileBadge name={file.name} />
          </div>

          <h1 className="mt-6 break-words font-display text-[1.7rem] font-medium leading-tight tracking-tight sm:text-3xl">
            {file.name}
          </h1>

          <p className="mt-3 font-mono text-xs uppercase tracking-wider text-ink-soft">
            {formatBytes(file.size)} ·{" "}
            {typeLabel({ mimeType: file.mimeType, originalName: file.name })}
          </p>

          <a
            href={file.url}
            download={file.name}
            className="download-btn group mt-8"
          >
            <span>Download</span>
            <DownloadArrow />
          </a>

          <p className="mt-5 text-xs text-ink-soft">
            Direct download — no sign-up, no waiting.
          </p>
          <p className="mx-auto mt-3 max-w-xs text-[0.7rem] leading-relaxed text-ink-soft/70">
            Android only. After downloading, open the file and allow installs
            from your browser if prompted.
          </p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

function DownloadArrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}
