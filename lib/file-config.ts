/**
 * The single file this site distributes.
 *
 * Hosted on Cloudflare R2 (zero egress fees → unlimited free downloads).
 * Everything here is overridable via environment variables, so you can point
 * the site at a different file from the Vercel dashboard without a code change.
 */
export interface FeaturedFile {
  name: string;
  url: string;
  size: number; // bytes
  mimeType: string;
}

export const featuredFile: FeaturedFile = {
  name: process.env.NEXT_PUBLIC_FILE_NAME || "maverick-sports.apk",
  url:
    process.env.NEXT_PUBLIC_FILE_URL ||
    "https://pub-6cb5d1a243924ea9b340e054c55ff523.r2.dev/maverick-sports.apk",
  size: Number(process.env.NEXT_PUBLIC_FILE_SIZE) || 81637216,
  mimeType:
    process.env.NEXT_PUBLIC_FILE_TYPE ||
    "application/vnd.android.package-archive",
};
