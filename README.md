# sharei

A lightweight, good-looking download page for a single file. The file itself is
hosted on **Cloudflare R2** (zero egress fees → unlimited free downloads); this
app is just the landing page, so it deploys cleanly to **Vercel** with no
server, database, or filesystem needed.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, **Add New → Project**, import the repo. No configuration needed —
   it's a standard Next.js app.
3. Done. The Download button links directly to the file on R2, so all download
   traffic goes R2 → user and never touches Vercel.

## Point it at a different file

The file is configured in `lib/file-config.ts`, with env-var overrides so you
can change it from the Vercel dashboard (Project → Settings → Environment
Variables) without editing code:

| Variable | Default |
| --- | --- |
| `NEXT_PUBLIC_FILE_NAME` | `maverick-sports.apk` |
| `NEXT_PUBLIC_FILE_URL`  | the R2 public URL of the file |
| `NEXT_PUBLIC_FILE_SIZE` | `81637216` (bytes, for display) |
| `NEXT_PUBLIC_FILE_TYPE` | `application/vnd.android.package-archive` |

To swap the file: upload the new one to R2 and update `NEXT_PUBLIC_FILE_URL`
(and the name/size for accurate display), then redeploy.

## Notes

- Make sure **public access** is enabled on the R2 bucket (the `pub-*.r2.dev`
  URL), or downloads will 404.
- The page reads `NEXT_PUBLIC_*` values at build time, so changing them in
  Vercel requires a redeploy to take effect.
- Don't upload `node_modules/` or `.next/` to GitHub — they're auto-generated
  (and already covered by `.gitignore`).
