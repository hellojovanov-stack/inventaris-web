# Laporan Praktikum Modul 11: JWT Auth & Keamanan Dasar

- **Nama:** Jovanov Alvin Bertram
- **NIM:** 103122400045
- **Kelas:** SE-08-02
- **Repository:** `inventaris-web` (`inventaris-be`)
- **Tanggal Uji:** 24 Desember 2026

## 1. Ringkasan Implementasi
- **Database & ORM:** PostgreSQL (`postgresql-x64-19`, port `5432`, database `inventaris_db`) dengan Prisma v6.19.3 dan migrasi `20261224143148_init_and_add_user` (model `Category`, `Product`, dan `User`).
- **Autentikasi:** `AuthModule`, `AuthService`, `AuthController`, `JwtStrategy`, `JwtAuthGuard`, dan `AuthDto` menggunakan hashing `bcrypt` serta JWT Bearer token.
- **Keamanan Dasar:** `helmet` (HTTP security headers), `CORS` (`http://localhost:5173`, `http://localhost:3000`), `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`), dan `ThrottlerGuard` (`ttl: 60000`, `limit: 30`).

## 2. Hasil Pengujian Endpoint
| Skenario | Endpoint | Hasil | Keterangan |
| :--- | :--- | :--- | :--- |
| Registrasi | `POST /auth/register` | `201 Created` | User `admin@test.com` (`cbcfa636-447b-4fcb-ad1a-a479d004cf33`) tersimpan |
| Login | `POST /auth/login` | `201 Created` | Mengembalikan `accessToken` JWT |
| Akses tanpa token | `GET /auth/me` | `401 Unauthorized` | Ditolak guard JWT |
| Akses dengan token | `GET /auth/me` | `200 OK` | Mengembalikan `userId` dan `email` `admin@test.com` |
| Rate limit & Helmet | Semua route | Aktif | Header CSP/`X-Content-Type-Options` serta `X-RateLimit-Limit: 30` muncul |

## 3. Daftar Screenshot Lampiran
1. `01-prisma-migrate.png` — Output `npx prisma migrate dev --name init_and_add_user`.
2. `02-nest-start.png` — Log `npm run start:dev` dengan mapping route `/auth/*`.
3. `03-register-login.png` — Respons `201` pada `/auth/register` dan `/auth/login`.
4. `04-auth-me-401-200.png` — Perbandingan `401 Unauthorized` (tanpa token) dan `200 OK` (dengan `Bearer <token>`).