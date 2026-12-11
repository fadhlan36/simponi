# Simponi — teman nabungmu

Aplikasi web untuk mencatat tabungan (bukan tracker pengeluaran), dengan tampilan pastel dan maskot chibi bernama **Poni**.

> Nama **Simponi** menggabungkan *simpan* + *simponi* (symphony) + *poni* — karena menabung itu seperti menyusun nada: satu setoran, satu nada.

Dibuat dengan **Next.js 16 (App Router) + Tailwind CSS v4 + Supabase + Vercel**.

## Mulai cepat

```bash
npm install
npm run dev
```

Buka http://localhost:3000 — kamu akan diarahkan ke halaman login.

**Mode demo** aktif otomatis selama `NEXT_PUBLIC_SUPABASE_URL` dan
`NEXT_PUBLIC_SUPABASE_ANON_KEY` kosong. Kredensial sudah terisi di form, tinggal
klik **Masuk**. Data dashboard memakai data contoh dan reset saat halaman dimuat ulang.

## Menyambungkan Supabase

1. Buat project di https://supabase.com (region terdekat: Singapore).
2. Buka **SQL Editor**, tempel isi `supabase/schema.sql`, lalu **Run**.
   Script ini aman dijalankan ulang.
3. Salin `.env.local.example` menjadi `.env.local` dan isi (file `.env.local`
   sudah disiapkan dengan placeholder):

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

   Pakai `NEXT_PUBLIC_SUPABASE_ANON_KEY` kalau project-mu masih memakai key
   model lama — keduanya didukung. Jangan pernah pakai secret / `service_role`
   key di sini.

4. Di **Authentication > URL Configuration**:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/auth/callback`
5. Untuk pengembangan cepat, matikan **Authentication > Providers > Email > Confirm email**
   supaya bisa langsung masuk setelah daftar.
6. Restart `npm run dev`, lalu daftar akun baru. Login sekarang memakai Supabase
   Auth dan dashboard membaca data asli dari tabel `goals` & `transactions`.
7. Opsional: jalankan `supabase/seed.sql` untuk membuat 3 target contoh beserta
   riwayat transaksinya (biar dashboard tidak kosong).

### Skema database

| Tabel | Isi |
|---|---|
| `profiles` | nama & avatar, otomatis dibuat saat user mendaftar |
| `goals` | target tabungan (`target_amount`, `saved_amount`, `deadline`) |
| `transactions` | setoran/penarikan, terhubung ke target |
| `record_transaction()` | fungsi atomik: simpan transaksi + update saldo target |

Semua tabel memakai Row Level Security — tiap user hanya bisa melihat dan
mengubah datanya sendiri.

## Deploy ke Vercel

1. Push repo ke GitHub.
2. Import ke Vercel.
3. Tambahkan environment variable `NEXT_PUBLIC_SUPABASE_URL` dan
   `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` di Project Settings.
4. Deploy.

## Struktur

```
src/
├─ app/
│  ├─ page.tsx                 # redirect ke /dashboard atau /login
│  ├─ login/                   # halaman login + daftar (server actions)
│  ├─ dashboard/               # layout, beranda, halaman placeholder
│  │  ├─ target/               # CRUD target (server actions + dialog)
│  │  ├─ riwayat/              # riwayat transaksi + filter + hapus
│  │  └─ profil/               # profil, edit nama, logout
│  └─ auth/callback/           # callback OAuth / konfirmasi email
├─ components/
│  ├─ characters.tsx           # maskot Poni & celengan (SVG, tanpa file gambar)
│  ├─ icons.tsx                # set ikon garis yang konsisten
│  ├─ auth/login-form.tsx
│  ├─ dashboard/               # topbar, stat cards, carousel, chart, riwayat, form
│  ├─ goals/                   # kartu target + dialog form
│  ├─ history/                 # daftar riwayat + filter
│  ├─ profile/                 # form profil
│  └─ ui/                      # dialog konfirmasi (dipakai bersama)
└─ lib/
   ├─ auth.ts                  # sesi (Supabase atau demo)
   ├─ dashboard-data.ts        # query data dashboard
   ├─ goals-data.ts            # query + mapper target
   ├─ transactions-data.ts     # query riwayat transaksi
   ├─ profile-data.ts          # data profil + statistik akun
   ├─ demo-data.ts             # data contoh mode demo
   ├─ series.ts                # perhitungan grafik progres
   └─ format.ts                # format rupiah / tanggal
```

## Catatan desain

- **Dua warna saja**: forest green `#245344` (primary) dan bone `#F7F5F0`
  (background). Semua tint/shade diturunkan dari keduanya, tokennya ada di
  `src/app/globals.css`.
- Komponen UI memakai **shadcn/ui** (Base UI) di `src/components/ui/`:
  button, input, label, card, dialog, select, badge, separator.
- Tanpa gradasi dan tanpa blob/blur dekoratif — permukaan datar dengan border
  1px dan radius konsisten.
- Maskot Poni memakai gambar `public/characters/poni.png` lewat `next/image`
  (komponen `PoniMascot`), jadi otomatis dioptimasi.
- Grafik progres dibuat manual dengan SVG (tanpa library chart) supaya ringan.
