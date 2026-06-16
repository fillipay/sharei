/** Human-readable byte size, e.g. 1536 -> "1.5 KB". */
export function formatBytes(bytes: number): string {
  if (!bytes || bytes < 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.min(
    units.length - 1,
    Math.floor(Math.log(bytes) / Math.log(1024))
  );
  const n = bytes / Math.pow(1024, i);
  const rounded = n >= 100 || i === 0 ? Math.round(n) : Number(n.toFixed(1));
  return `${rounded} ${units[i]}`;
}

/** Short uppercase extension label for a file badge, e.g. "report.pdf" -> "PDF". */
export function extLabel(name: string): string {
  const match = /\.([a-z0-9]+)$/i.exec(name.trim());
  if (!match) return "FILE";
  return match[1].slice(0, 4).toUpperCase();
}

/** Friendly, compact category drawn from mime type or extension. */
export function typeLabel(file: {
  mimeType?: string;
  originalName: string;
}): string {
  const mime = (file.mimeType || "").toLowerCase();
  if (mime.includes("android") || /\.apk$/i.test(file.originalName))
    return "Android app";
  if (mime.startsWith("image/")) return "Image";
  if (mime.startsWith("video/")) return "Video";
  if (mime.startsWith("audio/")) return "Audio";
  if (mime === "application/pdf") return "PDF";
  if (mime.includes("zip") || mime.includes("compressed") || mime.includes("tar"))
    return "Archive";
  if (mime.startsWith("text/")) return "Text";
  if (mime.includes("spreadsheet") || mime.includes("excel")) return "Spreadsheet";
  if (mime.includes("word") || mime.includes("document")) return "Document";

  const ext = extLabel(file.originalName);
  return ext === "FILE" ? "File" : ext;
}

/** Relative time from an ISO timestamp, e.g. "3 hr ago". */
export function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "recently";
  const sec = Math.max(0, Math.round((Date.now() - then) / 1000));
  if (sec < 45) return "just now";
  const min = Math.round(sec / 60);
  if (min < 60) return `${min} min ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr} hr ago`;
  const day = Math.round(hr / 24);
  if (day < 30) return `${day} day${day > 1 ? "s" : ""} ago`;
  const mo = Math.round(day / 30);
  if (mo < 12) return `${mo} mo ago`;
  return `${Math.round(mo / 12)} yr ago`;
}
