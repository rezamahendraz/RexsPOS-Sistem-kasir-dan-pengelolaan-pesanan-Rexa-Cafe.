# RexaPOS

## Menjalankan secara lokal

1. Install dependensi dengan `npm install`.
2. Salin `.env.example` menjadi `.env.local` (di PowerShell: `Copy-Item .env.example .env.local`).
3. Isi `REXA_POS_PIN` dengan PIN 6 angka. Buat secret sesi acak dengan:

   ```sh
   node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
   ```

   Tempel hasilnya ke `REXA_POS_SESSION_SECRET` di `.env.local`.
4. Jalankan `npm run dev`, lalu buka `http://localhost:3000`.

Jangan commit `.env.local` atau membagikan secret sesi. Login kedaluwarsa setelah 8 jam; lima PIN yang salah berturut-turut mengunci login selama 5 menit.
