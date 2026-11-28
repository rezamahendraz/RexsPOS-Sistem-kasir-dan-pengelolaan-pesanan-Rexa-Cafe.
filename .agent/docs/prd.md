# PRD: Sistem POS Kafe

Nov 28, 2026 · @reza mahendras

## 1. Problem statement

Kafe 1 outlet (1 kasir per shift, 2 shift per hari, bayar di depan) butuh POS yang menghitung diskon dan pajak otomatis, mencetak struk dan tiket dapur/bar, serta merekap kas per shift.

Masalah di bawah ini **hipotesis**, belum dikonfirmasi pemilik (lihat OQ-9).

| Siapa yang dirugikan | Kerugian | Penyebab yang diduga |
| --- | --- | --- |
| Pemilik | Uang bocor, selisih kas tak bisa ditelusuri, rekap makan waktu | Tidak ada catatan per shift dan per transaksi |
| Kasir | Salah hitung, disalahkan saat kas selisih | Diskon, pajak, dan kembalian dihitung manual |
| Barista/dapur | Salah buat atau pesanan terlewat | Pesanan diteruskan lisan atau tulis tangan |
| Pelanggan | Antre lama, total tidak transparan | Proses lambat, tanpa struk rinci |

## 2. Target user dan persona

Pengguna utama adalah kasir; pengguna kedua adalah pemilik. Barista/dapur hanya menerima tiket cetak. Kedua persona berikut ilustratif, bukan hasil riset.

|  | Persona A: Rani, kasir | Persona B: Dimas, pemilik |
| --- | --- | --- |
| Konteks | 22 tahun, satu-satunya kasir di shiftnya | 34 tahun, tidak selalu ada di kafe |
| Kemampuan | Lancar pakai ponsel, belum tentu pernah pakai POS | Paham angka, bukan orang teknis |
| Kebutuhan | Input cepat, total dan kembalian pasti benar, tombol besar | Omzet, kas per shift, dan diskon yang diberikan terlihat jelas |
| Frustrasi | Antrean menumpuk, salah varian, kas selisih | Rekap manual, diskon tak terkontrol |
| Sukses bila | Lancar setelah latihan singkat | Tutup hari tanpa hitung ulang |

## 3. Goals dan non-goals

**Goals MVP**

- G1. Kasir menyelesaikan transaksi umum (3 item, termasuk varian) dengan cepat. Target angka ada di bagian 9.
- G2. Diskon, pajak, total, dan kembalian dihitung sistem, tanpa kalkulator.
- G3. Setiap transaksi lunas menghasilkan struk dan tiket dapur/bar.
- G4. Setiap shift ditutup dengan angka kas seharusnya, kas dihitung, dan selisih.
- G5. Pemilik melihat penjualan per hari, shift, produk, dan metode bayar.

**Non-goals MVP**

- Mode offline. Transaksi hanya berjalan saat ada internet.
- Manajemen meja, open bill, bayar setelah makan.
- Split atau gabung bill, termasuk bayar campur tunai + QRIS.
- Stok bahan baku dan resep.
- Void/refund di aplikasi (risikonya ada di OQ-4).
- Member, loyalti, multi-outlet.
- iOS, Windows, dan web kasir. Hanya tablet Android.
- Integrasi ojek online dan software akuntansi.

## 4. User stories

**Kasir**

- US-1. Sebagai kasir, saya ingin masuk dengan PIN, supaya transaksi tercatat atas nama saya.
- US-2. Sebagai kasir, saya ingin membuka shift dengan modal kas awal, supaya selisih bisa dihitung.
- US-3. Sebagai kasir, saya ingin memilih menu dari grid per kategori, supaya input cepat.
- US-4. Sebagai kasir, saya ingin memilih varian dan add-on, supaya pesanan dan harga tepat.
- US-5. Sebagai kasir, saya ingin memberi diskon persen per item, supaya total langsung terpotong.
- US-6. Sebagai kasir, saya ingin pajak dihitung otomatis, supaya saya tidak salah hitung.
- US-7. Sebagai kasir, saya ingin memasukkan uang diterima, supaya kembalian muncul otomatis.
- US-8. Sebagai kasir, saya ingin menerima QRIS, supaya pelanggan bisa bayar non-tunai.
- US-9. Sebagai kasir, saya ingin struk tercetak setelah lunas, supaya pelanggan punya bukti.
- US-10. Sebagai kasir, saya ingin mencetak ulang struk atau tiket, supaya kertas habis atau macet tidak menghambat.
- US-11. Sebagai kasir, saya ingin menutup shift, supaya serah terima kas jelas.

**Barista/dapur**

- US-12. Sebagai barista, saya ingin menerima tiket berisi item, varian, dan catatan, supaya tidak salah buat.

**Pemilik**

- US-13. Sebagai pemilik, saya ingin mengelola menu, harga, dan varian, supaya kasir memakai data terbaru.
- US-14. Sebagai pemilik, saya ingin mengatur pajak dan printer, supaya perhitungan dan cetak sesuai.
- US-15. Sebagai pemilik, saya ingin melihat laporan penjualan dan shift, supaya bisa mengawasi tanpa hitung manual.

## 5. Daftar fitur

MVP berisi transaksi, cetak, shift, dan laporan. Kolom v2 dan Nanti adalah usulan prioritas.

| MVP | v2 | Nanti |
| --- | --- | --- |
| F1 Login PIN dan peran | Void/refund dengan persetujuan | Stok bahan baku dan resep |
| F2 Menu, varian, add-on | Split dan gabung bill, bayar campur | Member dan loyalti |
| F3 Keranjang dan input pesanan | Manajemen meja dan open bill | Multi-outlet |
| F4 Diskon per item dan pajak | QRIS dinamis, jika MVP memakai statis | Integrasi ojek online |
| F5 Pembayaran tunai dan QRIS | Ekspor laporan CSV/Excel | Integrasi akuntansi |
| F6 Struk dan tiket dapur/bar | Diskon per bill dan promo otomatis | Layar dapur (KDS) |
| F7 Shift dan kas | Batas diskon dengan PIN pemilik | Mode offline |
| F8 Laporan penjualan |  |  |
| F9 Pengaturan outlet, pajak, printer |  |  |

## 6. Functional requirement MVP

Semua uang disimpan sebagai bilangan bulat rupiah, dan server menjadi sumber data utama. Butir bertanda **\[Asumsi\]** berlaku sementara sampai pertanyaan terbukanya dijawab.

### F1. Login PIN dan peran

- Kasir memasukkan PIN akses bersama 6 digit pada layar login; verifikasi dilakukan di server dan PIN tidak dikirim ke kode browser.
- Login berhasil membuat sesi bertanda tangan dalam cookie `HttpOnly` yang berakhir setelah 8 jam. Cookie memakai `SameSite=Strict` dan `Secure` di production.
- Setelah 5 PIN salah berturut-turut, login dikunci selama 5 menit pada proses server tersebut.
- `REXA_POS_PIN` dan `REXA_POS_SESSION_SECRET` diatur lewat `.env.local`; file ini tidak boleh di-commit. Gunakan `.env.example` sebagai templat konfigurasi.
- Menu akun menyediakan aksi untuk mengunci aplikasi kembali tanpa menghapus tagihan atau data shift.

### F2. Menu, varian, add-on

- Pemilik mengelola kategori dan produk: kelompok minuman, makanan, atau camilan; nama, harga, foto menu JPG/PNG, status tersedia/habis, tujuan tiket (bar/dapur/tidak dicetak).
- Grup varian punya aturan wajib/opsional dan pilih satu/banyak (contoh: Ukuran wajib pilih satu; Topping opsional pilih banyak).
- Setiap opsi punya tambahan harga, boleh Rp0.
- Produk yang sudah pernah terjual hanya dinonaktifkan, tidak dihapus.
- Perubahan harga tidak mengubah transaksi lama.

### F3. Keranjang dan input pesanan

- Satu layar: grid menu di kiri, keranjang di kanan, mode landscape.
- Sebelum ditambahkan ke keranjang, setiap produk membuka rincian untuk menentukan jumlah dan catatan; minuman juga menyediakan pilihan level gula, sedangkan produk bervarian menampilkan ukuran dan add-on.
- Kasir bisa ubah jumlah setelah item masuk keranjang, menghapus item, dan mencari menu.
- Tipe pesanan: dine-in atau takeaway. Nama pemesan opsional diinput pada tagihan dan dicantumkan di struk serta ekspor Excel.
- Keranjang bertahan jika aplikasi tertutup.
- Tombol utama minimal 48 dp.

### F4. Diskon per item dan pajak

- Pemilik dapat mengatur diskon persen (bilangan bulat 0–100) untuk setiap menu dari navigasi Diskon. Pengaturan disimpan pada menu dan diterapkan otomatis pada pesanan baru.
- Kasir dapat mengubah diskon persen pada satu baris item. Diskon berlaku untuk seluruh jumlah di baris itu, termasuk add-on **\[Asumsi, OQ-5\]**.
- Struk menampilkan harga awal, persentase dan nominal potongan diskon per item, serta harga setelah diskon.
- Total berubah langsung. Sistem mencatat persen dan nominal diskon.
- Pemilik mengatur nama dan tarif pajak. Kasir tidak bisa mengubahnya.
- Pajak makanan/minuman (PBJT) ditetapkan lewat perda, [paling tinggi 10%](https://www.hukumonline.com/klinik/a/cara-menghitung-biaya-pajak-restoran-lt5faba191bbdee/). Perda juga bisa mengecualikan usaha beromzet di bawah batas tertentu. Pastikan tarif dan kewajiban kafe ke Bapenda setempat.
- Harga menu belum termasuk pajak **\[Asumsi, OQ-2\]**. Pajak dihitung dari total setelah diskon, dibulatkan ke rupiah terdekat **\[Asumsi\]**.
- Service charge tidak ada di MVP **\[Asumsi, OQ-2\]**.

Urutan hitung: (harga + add-on) × jumlah, dikurangi diskon baris, dijumlahkan, lalu ditambah pajak.

| Contoh (pajak 10%) | Nilai |
| --- | --- |
| Kopi susu 2 × Rp25.000 | Rp50.000 |
| Diskon 10% pada kopi susu | −Rp5.000 |
| Croissant 1 × Rp20.000 | Rp20.000 |
| Subtotal setelah diskon | Rp65.000 |
| Pajak 10% | Rp6.500 |
| **Total** | **Rp71.500** |
| Tunai diterima Rp100.000, kembalian | Rp28.500 |

### F5. Pembayaran tunai dan QRIS

- Satu transaksi memakai satu metode.
- Tunai: tombol uang pas dan nominal cepat, plus input manual. Tombol Selesai aktif hanya jika uang diterima ≥ total.
- Tanpa pembulatan tunai **\[Asumsi, OQ-3\]**.
- QRIS **\[Asumsi: statis, OQ-1\]**: layar menampilkan total besar; pelanggan memindai QR cetak. Kasir mengecek notifikasi di aplikasi merchant (bukan layar pelanggan), lalu menekan konfirmasi. Nomor referensi opsional.
- Jika dipilih QRIS dinamis: QR berisi nominal dibuat per transaksi, status lunas hanya dari konfirmasi payment gateway, ada batas waktu dan tombol cek status.
- Tidak ada biaya tambahan QRIS ke pelanggan.
- Untuk biaya merchant, BI menetapkan [MDR 0% sejak 1 Oktober 2026](https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2815926.aspx) untuk transaksi sampai Rp100.000 (semua merchant) dan sampai Rp500.000 (usaha mikro).
- Transaksi mendapat nomor unik dan baru berstatus lunas setelah server menyimpannya.

### F6. Struk dan tiket dapur/bar

- Setelah lunas, sistem otomatis mencetak struk, lalu tiket sesuai tujuan produk.
- Struk: nama dan alamat outlet, nomor transaksi, tanggal/jam, nama petugas shift, item + varian, diskon per item, subtotal, pajak, total, metode bayar, uang diterima, kembalian, catatan kaki.
- Tiket: nomor besar, tipe pesanan, label, item, varian, jumlah, catatan. Tanpa harga.
- Cetak ulang diberi tanda CETAK ULANG dan dicatat.
- Gagal cetak tidak membatalkan pembayaran. Status cetak per tujuan tampil dengan tombol coba lagi.

### F7. Shift dan kas

- Transaksi hanya bisa dibuat jika ada shift terbuka. Maksimal satu shift terbuka.
- Buka shift: input modal kas awal dan nama satu petugas yang membuka shift, lalu konfirmasi sebelum shift dimulai.
- Kas seharusnya = modal awal + total penjualan tunai.
- Tutup shift: petugas memasukkan kas fisik **sebelum** angka sistem ditampilkan, lalu mengonfirmasi penutupan. Selisih tidak nol wajib diberi catatan.
- Rekap tercetak: waktu, nama petugas, jumlah transaksi, tunai, QRIS, diskon, pajak, kas seharusnya, kas fisik, selisih.
- Kas masuk/keluar di tengah shift belum dispesifikasi (OQ-11).

### F8. Laporan penjualan

- Filter: hari ini, kemarin, bulan ini, bulan tertentu, rentang tanggal, semua data, dan per shift. Zona waktu mengikuti outlet.
- Ekspor Excel mengikuti rentang waktu dan filter petugas yang sedang dipilih pada laporan.
- Isi: penjualan kotor, diskon, penjualan bersih, pajak, total diterima, jumlah transaksi, rata-rata per transaksi.
- Rincian per produk, metode bayar, petugas shift, dan daftar diskon yang diberikan.
- Daftar transaksi bisa dicari menurut nomor dan dibuka detailnya.

### F9. Pengaturan outlet, pajak, printer

- Data struk: nama, alamat, telepon, catatan kaki.
- Tarif pajak wajib diisi (boleh 0%) sebelum transaksi pertama.
- Printer: tambah via alamat IP, tetapkan peran (struk/bar/dapur), tes cetak.

### Perangkat dan rekomendasi printer

Pakai printer thermal 80 mm dengan koneksi **LAN**, tersambung ke router yang sama dengan tablet. Ini menghindari pairing Bluetooth ke beberapa printer.

| Pilihan | Harga di listing | Catatan |
| --- | --- | --- |
| **Rekomendasi:** [Iware XS-80UL (USB + LAN)](https://www.tokopedia.com/klikbarcode/printer-thermal-kasir-80mm-iware-xs80-xs-80-xs-80-xs80bt-xs80ul-usb-bluetooth-lan-autocutter-1730824135818839381) | Rp942.292 tampil untuk varian USB-Bluetooth; cek harga varian LAN | ESC/POS, auto cutter, port laci kas, mencantumkan dukungan Android, garansi 1 tahun (tanpa head dan adaptor) |
| Premium: [Epson TM-m30III](https://www.tokopedia.com/barcode-store-solutions/printer-thermal-epson-tm-m30iii-cetak-struk-kasir-receipt-80mm-auto-cutter-usb-lan-wifi-bluetooth-1731234846158193684) | Rp4.711.905 (diskon; normal Rp4.960.000) | USB, LAN, Wi-Fi, Bluetooth, port laci kas. Listing tidak mencantumkan driver Android; uji SDK-nya dulu |

Harga dari listing Tokopedia, dicek 28 November 2026, dan bisa berubah. Beli 1 unit dan uji cetak dari tablet sebelum membeli sisanya. Siapkan 2 unit (kasir dan bar/dapur), kabel LAN, dan kertas 80 mm (OQ-7).

## 7. Sketsa data model

Transaksi menyimpan salinan nama, harga, dan tarif saat dijual, sehingga perubahan menu atau pajak tidak mengubah riwayat.

| Entitas | Field kunci | Relasi |
| --- | --- | --- |
| Outlet | id, nama, alamat, telepon, zona\_waktu, catatan\_struk, nama\_pajak, tarif\_pajak | Satu outlet |
| User | id, nama, peran, pin\_hash, aktif, gagal\_login, terkunci\_sampai | Milik Outlet |
| Category | id, nama, urutan | Punya banyak Product |
| Product | id, category\_id, nama, harga, tersedia, aktif, tujuan\_tiket | Punya grup varian |
| ModifierGroup | id, nama, wajib, pilih\_banyak | Punya banyak Modifier |
| ProductModifierGroup | product\_id, group\_id, urutan | Product ↔ ModifierGroup |
| Modifier | id, group\_id, nama, tambahan\_harga, aktif | Milik ModifierGroup |
| Shift | id, user\_id, dibuka\_at, ditutup\_at, modal\_awal, kas\_seharusnya, kas\_fisik, selisih, catatan, status | Punya banyak Order |
| Order | id, nomor, idempotency\_key, shift\_id, user\_id, tipe, label, subtotal\_kotor, total\_diskon, tarif\_pajak, nilai\_pajak, total, dibayar\_at | Punya item dan pembayaran |
| OrderItem | id, order\_id, product\_id, nama\_snapshot, harga\_snapshot, jumlah, diskon\_persen, diskon\_nominal, diskon\_oleh, total\_baris, catatan, tujuan\_tiket | Milik Order |
| OrderItemModifier | id, order\_item\_id, modifier\_id, nama\_snapshot, harga\_snapshot | Milik OrderItem |
| Payment | id, order\_id, metode, jumlah, uang\_diterima, kembalian, status, referensi, dikonfirmasi\_oleh, dikonfirmasi\_at | MVP: satu per Order lunas |
| Printer | id, nama, peran, alamat\_ip, port, aktif | Milik Outlet |
| PrintJob | id, order\_id atau shift\_id, printer\_id, jenis, status, percobaan, cetak\_ulang | Antrean cetak |
| AuditLog | id, user\_id, aksi, entitas, data\_lama, data\_baru, waktu | Harga, pajak, diskon, cetak ulang |

## 8. Edge case dan failure state

Prinsipnya: tidak boleh ada transaksi ganda, dan tidak boleh ada status lunas tanpa tersimpan di server.

| Kasus | Perilaku sistem |
| --- | --- |
| Internet mati sebelum bayar | Tombol bayar nonaktif, tampil peringatan, keranjang disimpan |
| Koneksi putus saat menyimpan transaksi | Status "belum pasti"; cek ulang dengan idempotency key yang sama sebelum boleh membuat transaksi baru. Struk belum dicetak |
| Pelanggan sudah bayar (tunai/QRIS) tetapi internet mati | Transaksi tetap tertunda di tablet dan dikirim ulang saat tersambung. Prosedur manual sementara: OQ-12 |
| Tombol Selesai diketuk dua kali | Tombol terkunci; server menolak duplikat |
| Aplikasi atau tablet mati di tengah transaksi | Keranjang dan transaksi tertunda dipulihkan |
| Printer mati, kertas habis, IP berubah | Transaksi tetap lunas; notifikasi dan tombol cetak ulang. IP printer harus dibuat tetap di router |
| Struk tercetak, tiket bar gagal | Tampilkan tujuan yang gagal; cetak ulang hanya tujuan itu |
| Pelanggan menunjukkan bukti QRIS, notifikasi tidak masuk | Jangan konfirmasi. Transaksi tetap belum lunas |
| Kasir salah konfirmasi lunas atau salah input | Tidak ada void di MVP. Penanganan: OQ-4 |
| Kasir ganti metode bayar sebelum lunas | Boleh. Jika QRIS dinamis, QR lama dibatalkan atau dicek statusnya dulu |
| Diskon di luar 0–100 | Ditolak |
| Diskon 100%, total Rp0 | Perlu keputusan (OQ-5). Sementara: diizinkan, tanpa pembayaran, tercatat di laporan |
| Uang tunai kurang dari total | Tombol Selesai nonaktif |
| Produk dinonaktifkan atau harga berubah saat ada di keranjang | Sebelum bayar, tampilkan perubahan dan minta kasir mengonfirmasi |
| Tarif pajak diubah saat shift berjalan | Berlaku untuk transaksi berikutnya saja |
| Shift lupa ditutup | Kasir berikutnya tidak bisa membuka shift; Pemilik bisa menutup paksa dengan input kas fisik dan alasan |
| Tutup shift saat masih ada transaksi tertunda | Ditolak sampai transaksi selesai atau dibatalkan sebelum dibayar |
| Shift melewati tengah malam | Laporan shift memakai shift; laporan harian memakai waktu bayar |
| Jam tablet salah | Waktu transaksi memakai jam server |

## 9. Success metrics

MVP dinyatakan **selesai** jika semua metrik di bawah tercapai selama 14 hari berturut-turut pemakaian nyata. Definisi dan angka ini usulan, karena jawaban "se-workit mungkin" belum terukur (OQ-9).

| Metrik | Target | Cara ukur |
| --- | --- | --- |
| Waktu transaksi tunai, 3 item, dari ketukan pertama sampai lunas | Median ≤ 30 detik | Log aplikasi |
| Latihan kasir baru sampai bisa 5 skenario tanpa bantuan | ≤ 30 menit | Uji langsung |
| Salah hitung total, diskon, pajak, kembalian | 0 | Uji otomatis dan keluhan |
| Transaksi ganda | 0 | Audit data |
| Struk dan tiket tercetak pada percobaan pertama | ≥ 99% | Status PrintJob |
| Shift ditutup lewat sistem | 100% | Data Shift |
| Shift dengan selisih kas Rp0 | ≥ 95% | Data Shift |
| Total sistem cocok dengan uang tunai + mutasi QRIS | 100% hari, selisih dijelaskan | Rekonsiliasi pemilik |
| Aplikasi crash saat jam buka | 0 per minggu | Crash report |

**Skenario uji kasir:** transaksi bervarian, diskon per item, bayar tunai, bayar QRIS, cetak ulang.

## 10. Open questions

Jawab OQ-1, OQ-2, dan OQ-4 sebelum development dimulai, karena mengubah alur uang.

| ID | Pertanyaan | Asumsi sementara |
| --- | --- | --- |
| OQ-1 | QRIS statis atau dinamis? Penyedia mana, dan sudah punya akun merchant? | Statis |
| OQ-2 | Berapa tarif pajak? Apakah kafe wajib memungut? Harga menu sudah termasuk pajak? Ada service charge? | Belum termasuk; tanpa service charge |
| OQ-3 | Total tunai dibulatkan? Ke berapa, naik atau turun? | Tanpa pembulatan |
| OQ-4 | Bagaimana mengoreksi transaksi yang sudah lunas tetapi salah? Rekomendasi: tarik void sederhana dengan PIN pemilik ke MVP | Dicatat di catatan tutup shift |
| OQ-5 | Ada batas diskon untuk kasir? Boleh 100%? Add-on ikut terdiskon? Wajib alasan? | 0–100%, add-on ikut, tanpa alasan |
| OQ-6 | Bagaimana pesanan diantar: nomor meja, nama, atau nomor antrean? Ada ojek online? | Label opsional; ojol di luar scope |
| OQ-7 | Dapur dan bar terpisah? Berapa printer? Pakai laci kas yang terbuka otomatis? | 2 printer; laci kas belum masuk scope |
| OQ-8 | Berapa transaksi per hari saat ramai, dan berapa jumlah menu? | Belum ada |
| OQ-9 | Apa masalah terbesar di kasir sekarang, dan apakah definisi selesai di bagian 9 disetujui? | Hipotesis bagian 1 |
| OQ-10 | Target rilis, budget, anggota tim, teknologi, hosting, dan versi Android tablet? | Belum ada |
| OQ-11 | Ada pengeluaran atau tambahan kas dari laci di tengah shift? | Tidak ada fiturnya |
| OQ-12 | Saat internet mati, apakah kafe tetap melayani dengan nota manual? Bagaimana dicatat kemudian? Ada internet cadangan? | Transaksi baru berhenti; disarankan hotspot cadangan |
