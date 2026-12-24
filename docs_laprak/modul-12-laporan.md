# Laporan Praktikum Modul 12: Testing & Optimisasi Performa

| Identitas | Keterangan |
| :--- | :--- |
| **Nama** | Jovanov Alvin Bertram |
| **NIM** | 103122400045 |
| **Kelas** | SE-08-02 |
| **Proyek / Repositori** | `inventaris-web-modul12` (`inventaris-be`) |
| **Tanggal Pengujian** | 24 Desember 2026 |

## 1. Tujuan Praktikum
- Menyiapkan lingkungan pengujian terisolasi pada salinan backend (`inventaris-web-modul12/inventaris-be`) agar tidak mengganggu hasil Modul 11.
- Menyusun dan menjalankan unit test menggunakan Vitest (termasuk mocking Prisma dan `JwtService` dengan `signAsync`, serta verifikasi hashing `bcrypt`).
- Menjalankan smoke end-to-end (E2E) test menggunakan Vitest E2E config dan Supertest.
- Mengukur cakupan kode (*code coverage*) menggunakan provider `v8`.
- Melakukan *static analysis* / linting dengan `oxlint` serta memastikan build produksi (`nest build`) berjalan bersih.

## 2. Lingkungan & Tech Stack
- **Runtime & Framework:** Node.js, NestJS 12
- **Database & ORM:** PostgreSQL (`inventaris_db`), Prisma v6.19.3
- **Testing & Linting:** Vitest (`v4.1.12`), coverage `v8`, Supertest, `oxlint` (`--type-aware`)
- **Lokasi Kerja:** `C:\Users\DELL\inventaris-web-modul12\inventaris-be`

## 3. Langkah Pelaksanaan & Penyesuaian Teknis
1. **Isolasi Proyek & Utilitas Dasar:** Salinan proyek disiapkan di `inventaris-web-modul12/inventaris-be`, lalu konfigurasi `vitest.config.e2e.ts` diselaraskan agar memuat `.env` (`dotenv/config`) dan menjalankan `**/*.e2e-spec.ts`.
2. **Unit Test `AuthService`:** Menyesuaikan `src/auth/auth.service.spec.ts` dengan implementasi asli `src/auth/auth.service.ts` (`register()` menolak email terdaftar dengan `ConflictException`, meng-hash password dengan `bcrypt` tanpa `signAsync`, dan mengembalikan `{ message: 'Registrasi berhasil', user }`; `login()` menolak user/password salah dengan `UnauthorizedException` dan memanggil `jwtService.signAsync` saat valid).
3. **Konfigurasi Coverage:** Menempatkan `vitest.config.ts` di root `inventaris-be` (setelah sempat berada di `src/auth/`) dengan reporter `text` dan `html`.
4. **Linting & Perbaikan Floating Promise:** Menjalankan `npm run lint` dan memperbaiki 1 error `typescript(no-floating-promises)` pada `bootstrap()` di `src/main.ts` dengan operator `void`.

## 4. Hasil Pengujian & Verifikasi

| Jenis Pemeriksaan | Perintah | Hasil | Ringkasan Output |
| :--- | :--- | :--- | :--- |
| **Unit Test** | `npm test` | PASS | 2 test files passed (`app.controller.spec.ts`, `auth.service.spec.ts`), 6 tests passed |
| **E2E Test** | `npm run test:e2e` | PASS | 1 test file passed (`test/app.e2e-spec.ts`), 1 test passed (`/ (GET)`) |
| **Coverage (v8)** | `npx vitest run --coverage` | PASS | Total `44.61%` Stmts / `45.31%` Lines; `auth.service.ts` `100%` lines (`87.5%` branch) |
| **Linting** | `npm run lint` | PASS | `Found 0 warnings and 0 errors.` (17 files) |
| **Build** | `npm run build` | PASS | `nest build` selesai tanpa error |

## 5. Analisis Coverage & Optimisasi Performa
- Logika inti pada `auth.service.ts` (100% lines), `app.controller.ts` (100% lines), dan `app.service.ts` (100% lines) sudah teruji; file infrastruktur (`app.module.ts`, `auth.controller.ts`, `jwt.strategy.ts`, `http-exception.filter.ts`, `prisma.service.ts`) masih 0%–50% karena belum ada spec terpisah.
- Terdapat duplikasi berkas guard (`src/auth/jwt-auth.guard.ts` dan `src/auth/guards/jwt-auth.guard.ts`) yang perlu dirapikan pada iterasi lanjutan.
- Pengecekan indeks (`@unique` / `@@index`) pada `prisma/schema.prisma` serta `npx prisma validate` disiapkan sebagai tindak lanjut optimisasi query.

## 6. Lampiran Bukti Screenshot
- `screenschot/run test.png` — hasil `npm test` (6/6 passed)
- Hasil `npm run test:e2e` (1/1 passed)
- Hasil `npx vitest run --coverage` (tabel v8)
- Hasil `npm run lint` (`0 warnings, 0 errors`) dan `npm run build`