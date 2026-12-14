# Ndarul Portfolio

Portfolio bilingual (EN/ID) untuk case study product design dan software engineering. Data dari Firebase Firestore dengan fallback seed lokal. Static export Next.js, di-host di Firebase Hosting.

## Stack

- Next.js 16.5 (App Router, `output: "export"`) · React 19.3 · TypeScript 5
- Tailwind CSS 4.3 · Framer Motion 15 · next-themes · Lucide 1
- Firebase JS SDK 12 (Firestore client read) + Firebase Hosting
- Firebase Admin SDK 14 (local seed / CMS only, not in static export)
- Node.js ≥ 20.9 (Firebase 13 butuh Node ≥ 24 — ditahan)

## Setup

```bash
npm install
cp .env.example .env.local
# isi NEXT_PUBLIC_FIREBASE_* (+ ADMIN_KEY / service account untuk CMS lokal)
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## CV

Edit `public/cv/cv-uiux.html` dan `public/cv/cv-dev.html`. Jalankan `npm run build:cv` untuk memperbarui kedua PDF saat dev server sudah berjalan. Buka ulang pratinjau untuk melihat perubahan.

`npm run dev` dan `npm run build` otomatis membuat PDF sebelum Next.js berjalan. Script memakai `google-chrome` dalam mode headless. Atur `CHROME_PATH` jika lokasi Chrome atau Chromium berbeda. Build gagal bila konten melebihi satu halaman A4. Untuk memperbarui folder `out/`, jalankan `npm run build`.

## Environment

Salin dari `.env.example` ke `.env.local` (file ini di-gitignore):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

ADMIN_KEY=
FIREBASE_SERVICE_ACCOUNT=
# atau: GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccount.json
```

`NEXT_PUBLIC_*` ter-bundle ke client. Jangan commit service account / `.env.local`.

Local CMS (`/admin`, gitignored) dan `npm run seed` memakai **Firebase Admin SDK** (bypass Security Rules).

## Commands

```bash
npm run dev             # Dev server
npm run build           # Static export → /out
npm run start           # Serve /out
npm run lint
npm run typecheck
npm run seed            # Seed Firestore via Admin SDK
npm run deploy:rules    # Deploy firestore.rules
npm run deploy:hosting  # Deploy Hosting (jalankan build dulu)
npm run deploy          # build + deploy hosting
```

Produksi memakai `output: "export"` — preview lewat `npm run start`, bukan `next start`. Build font Google: `npx next build --webpack` jika Turbopack gagal.

## Security notes

- Firestore: public **read** untuk koleksi portfolio; client **write** hanya claim FireCMS (`fireCMSUser`).
- Admin CMS lokal + seed: Firebase Admin SDK + `ADMIN_KEY` (tidak di-deploy).
- Jangan simpan secret di dokumen Firestore.
