powershell -NoProfile -Command "$md = @'
# Laporan Praktikum Modul 13 — Integrasi Modul AI Full-Stack

- **Nama:** Jovanov Alvin Bertram
- **NIM:** 103122400045
- **Kelas:** SE-08-02
- **Repositori:** `https://github.com/hellojovanov-stack/inventaris-web.git` (`main`)

## Ringkasan Implementasi
1. **Backend (`inventaris-be`)**
   - Memperbaiki import `JwtAuthGuard` pada `src/ai/ai.controller.ts` menjadi `../auth/jwt-auth.guard.js`.
   - Mendaftarkan `AiModule` pada array `imports` di `src/app.module.ts` (di luar `ThrottlerModule.forRoot`).
   - Verifikasi build NestJS (`npm run build`) lolos tanpa error pada `src/`.
2. **Frontend (`inventaris-fe`)**
   - Inisialisasi proyek React + Vite + TypeScript.
   - Membuat komponen `src/components/AiTaskComposer.tsx` untuk memanggil `POST /ai/parse-task` dengan header `Authorization: Bearer <token>`, menampilkan status loading/error, hasil JSON, dan tombol penerapan hasil.
   - Memasang `AiTaskComposer` pada `src/App.tsx` dan memverifikasi `npm run build`.

## Riwayat Commit
- `cd3dca1` — `feat(ai): daftarkan AiModule dan perbaiki import guard`
- `0e9cc20` — `feat(fe): tambah AiTaskComposer untuk parse task AI`
'@; Set-Content -Path 'docs_laprak\modul-13-laporan.md' -Value $md -Encoding UTF8"