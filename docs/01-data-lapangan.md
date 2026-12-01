# 01 · Data Lapangan

**Minggu:** PTS−4 · **Dinilai di:** PTS, kriteria *Pattern & data lapangan* (15 poin, bersama bagian pola di `03`)

> [!TIP]
> **Pilar CT yang dilatih: Pattern Recognition.** Pola hanya bisa ditemukan dari data yang nyata. Minggu ini kamu mengumpulkan bahan mentahnya: kejadian, angka, dan kutipan. Kamu belum menyimpulkan apa-apa; menghitung pola dilakukan di `03`.

## 1. Yang harus ada

Pilih **satu jalur**. Minimum terpenuhi kalau satu jalur lengkap. Dua jalur yang sama-sama setengah jadi (misalnya 2 narasumber dan 10 transaksi) **tidak** memenuhi minimum.

**Jalur A: minimal 3 narasumber**

- [ ] 3 orang berbeda (kode `N1`, `N2`, `N3`) yang benar-benar terlibat dengan jenis UMKM kasusmu: pemilik, karyawan, atau pelanggan tetap.
- [ ] Setiap narasumber menjawab **minimal 5 pertanyaan** tentang kejadian yang sudah terjadi (bukan pendapat atau rencana).
- [ ] Setiap narasumber punya **minimal 1 kutipan langsung**.

**Jalur B: minimal 20 data transaksi**

- [ ] **20 baris** transaksi nyata (kode `T01` sampai `T20`), dari catatan pemilik (dengan izin) atau dari pengamatanmu langsung.
- [ ] Setiap baris punya **minimal 5 kolom** terisi.

**Kedua jalur**

- [ ] Bagian "Sumber dan izin" terisi: dari mana data didapat, bagaimana caranya, dan izin yang diberikan.
- [ ] **Minimal 3 temuan awal**, masing-masing menyebut kode buktinya (misalnya `N2`, `T05`).
- [ ] Tidak ada data pribadi (lihat 2.3).

Data yang dikarang, oleh kamu sendiri atau oleh AI, tidak dihitung. Nilai plus: minimal satu narasumber (Jalur A) adalah **pemilik** UMKM nyata yang sejenis dengan kasusmu, dan izinnya tercatat. Plus ini menaikkan nilai satu tingkat, hanya kalau hitungan polamu di `03` cocok dengan data di file ini.

## 2. Cara mengerjakan

### 2.1 Wawancara singkat: tanya kejadian, bukan pendapat

Pakai tiga aturan dari Rob Fitzpatrick, *The Mom Test* (2013):

1. Bicarakan hidup dan pekerjaan mereka, bukan ide aplikasimu.
2. Tanyakan kejadian spesifik yang sudah terjadi, bukan pendapat atau rencana ke depan.
3. Lebih banyak mendengar daripada bicara.

Orang cenderung menjawab "iya, bagus" kalau ditanya pendapat, supaya sopan. Kejadian nyata lebih sulit dikarang. Bandingkan:

| Pertanyaan buruk (pendapat atau masa depan) | Pertanyaan baik (kejadian nyata) |
|---|---|
| "Bapak butuh aplikasi tiket servis?" | "Kapan terakhir ada jam pelanggan yang tertukar? Ceritakan dari awal." |
| "Janji ambil sering meleset, ya?" | "Minggu lalu, berapa pelanggan yang datang tapi jamnya belum jadi?" |
| "Berapa lama biasanya servis mesin?" | "Jam terakhir yang diservis mesinnya, masuk hari apa dan selesai hari apa?" |
| "Kalau ada aplikasinya, Bapak mau pakai?" | "Sekarang titipan jam dicatat di mana? Boleh saya lihat?" |

Tips praktis:

- 10 sampai 15 menit per narasumber cukup. Siapkan 6 sampai 8 pertanyaan, pakai minimal 5.
- Setiap jawaban yang menarik, susul dengan "Lalu apa yang Bapak/Ibu lakukan?" atau "Itu terjadi berapa kali bulan ini?"
- Catat angka, nama hari, dan kejadian. Jangan mencatat kesimpulanmu sendiri sebagai jawaban.
- Jangan menceritakan ide aplikasimu sampai wawancara selesai.

### 2.2 Mengumpulkan 20 transaksi

1. Tentukan kolom dulu (minimal 5), misalnya waktu, barang atau jasa, jumlah, harga, dan catatan masalah.
2. Ambil 20 transaksi **berturut-turut**, bukan memilih yang menarik saja. Pilihan yang disaring membuat pola palsu.
3. Tulis sumbernya: buku nota pemilik, rekap kasir, atau pengamatan langsung di jam tertentu.

### 2.3 Izin dan privasi

Repo kamu **public**. Siapa pun bisa membacanya.

- Minta izin lisan, jelaskan bahwa data dipakai untuk tugas kuliah dan akan tampil di internet tanpa nama. Tulis hasilnya: `Izin: ya (lisan)`.
- Pakai kode: narasumber `N1`, pelanggan `P-01`, transaksi `T01`.
- **Jangan** menulis nama lengkap, nomor HP, alamat rumah, plat nomor, atau foto wajah. Jangan mengunggah foto nota yang memuat nama atau nomor pelanggan.
- Nama usaha hanya ditulis kalau pemiliknya mengizinkan. Kalau tidak, tulis jenis dan wilayahnya, misalnya "laundry kiloan dekat kampus".

Dasar hukumnya: UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.

> [!CAUTION]
> **Data pribadi nyata di repo menurunkan nilai.** Kalau nama lengkap, nomor HP, alamat rumah, plat nomor, atau foto wajah narasumber atau pelanggan ada di file mana pun di repo, kriteria *Pattern & data lapangan* di PTS langsung bernilai Kurang. Di PAS, data pribadi nyata di repo atau di video membuat kriteria *Prototipe* langsung Kurang.

### 2.4 Peran AI minggu ini

AI boleh membantu menyusun daftar pertanyaan atau memeriksa apakah pertanyaanmu menanyakan pendapat. AI **tidak boleh** mengarang jawaban atau transaksi. Catat pemakaiannya di `prompt-journal.md`.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto** (kios servis jam kecil; masalahnya: jam pelanggan tertukar dan janji ambil sering meleset). Kasus ini tidak ada di bank kasus. **Data fiktif untuk keperluan pembelajaran.** Contoh ini memakai Jalur B.

**Jalur:** B (transaksi)

**Sumber dan izin:** buku nota Pak Darto, 20 tiket berturut-turut sejak Senin pekan pertama pengamatan. Disalin di kios dengan izin lisan Pak Darto (`Izin: ya (lisan)`). Nama dan nomor HP pelanggan tidak disalin. Hari ditulis sebagai "hari ke-": hari ke-1 = Senin, hari ke-7 = Minggu (kios tutup).

<details>
<summary><b>Lihat 20 baris transaksi contoh</b></summary>

| Kode | Masuk (hari ke-) | Pekerjaan | Ciri jam | Janji ambil (hari ke-) | Selesai (hari ke-) | Biaya (Rp) | Catatan |
|---|---|---|---|---|---|---|---|
| T01 | 1 | Baterai | analog perak, rantai | 1 | 1 | 25.000 | |
| T02 | 1 | Mesin | analog hitam, kulit | 3 | 4 | 150.000 | pelanggan datang hari ke-3, belum jadi |
| T03 | 2 | Tali | digital hitam, karet | 2 | 2 | 35.000 | |
| T04 | 2 | Kaca | analog emas, rantai | 4 | 3 | 60.000 | |
| T05 | 2 | Baterai | digital biru, karet | 2 | 2 | 25.000 | |
| T06 | 3 | Mesin | analog hitam, kulit | 5 | 8 | 150.000 | tertukar dengan T02 |
| T07 | 3 | Baterai | analog putih, kulit | 3 | 3 | 25.000 | |
| T08 | 4 | Kaca | digital hitam, karet | 6 | 5 | 60.000 | |
| T09 | 4 | Baterai | analog perak, rantai | 4 | 4 | 25.000 | |
| T10 | 4 | Tali | analog cokelat, kulit | 4 | 4 | 40.000 | |
| T11 | 5 | Mesin + Kaca | analog perak, rantai | 8 | 10 | 200.000 | pelanggan tanya lewat WA 2 kali |
| T12 | 5 | Baterai | digital hitam, karet | 5 | 5 | 25.000 | |
| T13 | 6 | Kaca | analog emas, kulit | 8 | 8 | 60.000 | |
| T14 | 6 | Baterai | analog hitam, kulit | 6 | 6 | 25.000 | |
| T15 | 8 | Mesin | analog hitam, kulit | 10 | 11 | 150.000 | hampir tertukar dengan T16 |
| T16 | 8 | Kaca | analog hitam, kulit | 10 | 9 | 60.000 | hampir tertukar dengan T15 |
| T17 | 9 | Tali | digital putih, karet | 9 | 9 | 35.000 | |
| T18 | 9 | Baterai | analog emas, rantai | 9 | 9 | 25.000 | |
| T19 | 10 | Mesin | digital hitam, karet | 12 | 13 | 150.000 | |
| T20 | 11 | Baterai | analog perak, kulit | 11 | 11 | 25.000 | |

</details>

**Temuan awal**

| Kode | Temuan | Bukti |
|---|---|---|
| TA1 | Ganti baterai dan ganti tali selalu selesai di hari yang sama dengan hari masuk. | T01, T03, T05, T07, T09, T10, T12, T14, T17, T18, T20 |
| TA2 | Janji ambil yang meleset selalu pekerjaan mesin. | T02, T06, T11, T15, T19 |
| TA3 | Jam yang tertukar atau hampir tertukar sama-sama analog hitam bertali kulit, dan semuanya menginap. | T02, T06, T15, T16 |

Perhatikan: temuan awal hanya menyebut apa yang terlihat. Menghitung dan menyimpulkan baru dilakukan di `03`.

## 4. Cek sebelum commit

- [ ] Satu jalur sudah lengkap: 3 narasumber dengan masing-masing 5 pertanyaan dan 1 kutipan, **atau** 20 baris transaksi dengan 5 kolom.
- [ ] Setiap pertanyaan menanyakan kejadian yang sudah terjadi, bukan pendapat atau rencana.
- [ ] Ada 3 temuan awal dan setiap temuan menyebut kode buktinya.
- [ ] Tidak ada nama lengkap, nomor HP, alamat, plat nomor, atau foto wajah di file ini.
- [ ] Bagian jalur yang tidak dipakai (5.3A atau 5.3B) sudah dihapus.

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

### 5.1 Jalur yang dipilih

`A (narasumber)`

### 5.2 Sumber dan izin

`Data diperoleh melalui wawancara berbasis chat WhatsApp dengan tiga narasumber, yaitu pemilik usaha katering, pembelanja bahan, dan pelanggan. Wawancara dilaksanakan pada 25 November 2026. Ketiga narasumber telah memberikan izin tertulis melalui chat untuk menggunakan informasi wawancara sebagai bahan pengerjaan tugas perkuliahan. Identitas narasumber disamarkan dan informasi pribadi tidak dicantumkan dalam repository publik.`

### 5.3 A Narasumber (hapus bagian ini kalau memakai Jalur B)

#### N1

| | |
|---|---|
| Peran | `Pemilik Usaha` |
| Hubungan dengan kasus | `Pemilik usaha katering rumahan yang menjalankan usaha nasi kotak.` |
| Cara dan lama | `chat, satu hari` |
| Izin | `ya (tertulis di chat)` |

| No | Pertanyaan | Jawaban ringkas |
|---|---|---|
| 1 | `Berapa lama usaha berjalan dan produk apa yang dijual?` | `Tujuh tahun; menjual nasi kotak.` |
| 2 | `Berapa banyak pesanan dalam seminggu dan rata-rata porsinya?` | `Paling banyak enam pesanan per minggu, rata-rata 50 porsi per pesanan.` |
| 3 | `Dari mana pesanan masuk dan di mana dicatat?` | `Melalui WhatsApp dan pelanggan datang langsung; dicatat di handphone.` |
| 4 | `Data apa yang dicatat dan kapan batas pemesanan?` | `Nama, tanggal antar, dan jumlah porsi. Batas pemesanan H-1 dan minimal lima porsi.` |
| 5 | `Bagaimana menghitung bahan dan menyesuaikan jumlahnya?` | `Menggunakan kalkulator. Jika porsi menjadi dua kali lipat, bumbu juga menjadi dua kali lipat. Untuk 20 porsi, beras biasanya empat liter dan masih tersisa sedikit.` |
| 6 | `Apakah produksi diberi porsi cadangan?` | `Dilebihkan sekitar dua sampai lima porsi.` |
| 7 | `Bahan atau harga apa yang menjadi perhatian?` | `Takaran bahan belum seluruhnya dihitung dengan standar tetap. Harga telur, minyak, dan sayuran dapat berubah.` |
| 8 | `Bagaimana belanja dilakukan dan apakah pernah kekurangan bahan?` | `Pesanan yang berdekatan waktunya biasanya digabung belanjanya. Berbelanja kepada tukang sayur langganan. Pada awal usaha pernah kekurangan bahan sehingga harus membeli lagi.` |
| 9 | `Apa hal yang paling merepotkan atau merugikan?` | `Permintaan potongan harga per porsi dari pelanggan.` |

Kutipan langsung N1: 

> “Dilebihin 2–5 porsi.”

> “Kalau deketan beda sehari biasanya digabung.”

Kutipan pertama berkaitan dengan porsi cadangan, sedangkan kutipan kedua menjelaskan kebiasaan menggabungkan belanja untuk pesanan yang waktunya berdekatan. 

#### N2

| | |
|---|---|
| Peran | `Pembelanja Bahan` |
| Hubungan dengan kasus | `Pembelanja bahan yang terlibat dalam pembelian kebutuhan produksi katering.` |
| Cara dan lama | `chat, satu hari` |
| Izin | `ya (tertulis di chat)` |

| No | Pertanyaan | Jawaban ringkas |
|---|---|---|
| 1 | `Siapa yang menentukan jumlah bahan dan menu apa yang biasa dibuat?` | `Pemilik katering menentukan jumlah bahan. Contoh menu: ayam goreng, capcay, tahu/tempe goreng, dan sambal.` |
| 2 | `Bahan apa yang sering salah dihitung atau kurang?` | `Sayuran.` |
| 3 | `Apakah cara hitung berubah untuk 50, 100, dan 200 porsi?` | `Cara menghitungnya sama.` |
| 4 | `Jika beberapa pesanan memakai bahan sama, apakah dihitung terpisah atau digabung?` | `Dihitung terpisah.` |
| 5 | `Bagaimana sisa bahan ditangani?` | `Sebagian bahan dapat disimpan di kulkas, sedangkan bahan yang tidak dapat disimpan terpaksa dibuang.` |
| 6 | `Harga bahan apa yang sering berubah?` | `Telur dan sayur-sayuran.` |

Kutipan langsung N2: 

> “Bahan sayuran.”

> “Dihitung terpisah.”

Kutipan pertama merupakan jawaban mengenai bahan yang sering kurang/salah hitung. Kutipan kedua menjelaskan cara perhitungan bahan untuk beberapa pesanan.

#### N3

| | |
|---|---|
| Peran | `Pelanggan` |
| Hubungan dengan kasus | `Pelanggan yang pernah memesan 50 porsi nasi kotak untuk acara Persami.` |
| Cara dan lama | `chat, satu hari` |
| Izin | `ya (tertulis di chat)` |

| No | Pertanyaan | Jawaban ringkas |
|---|---|---|
| 1 | `Untuk acara apa pelanggan memesan dan berapa porsinya?` | `Acara Persami, 50 porsi.` |
| 2 | `Bagaimana cara menemukan katering dan apa kesulitannya?` | `Mendapatkan informasi dari kenalan teman; kesulitannya menemukan katering dengan harga yang diinginkan.` |
| 3 | `Informasi apa yang ingin diketahui sebelum memesan?` | `Menu dan harga per porsi.` |
| 4 | `Apakah pernah terjadi masalah pesanan?` | `Pernah mengalami keterlambatan. Pesanan untuk acara sekolah diminta tiba sebelum makan siang, tetapi sampai setelah jam makan siang.` |
| 5 | `Pada pesanan 50 porsi untuk acara Persami sebelumnya, apakah pihak katering pernah menghubungi kembali untuk mengonfirmasi jumlah porsi, menu, atau waktu pengantaran sebelum hari acara?` | `Iya, pihak katering pernah menghubungi kembali untuk melakukan konfirmasi.` |

Kutipan langsung N3: 

> “Menu dan harga per porsi.”

> “Pernah sekali telat, memesan untuk acara sekolah, minta diantar sebelum jam makan siang, tetapi sampai di tempat setelah jam makan siang.”

> “Iya, pihak katering pernah menghubungi kembali untuk konfirmasi.”

Kutipan pertama menunjukkan informasi yang ingin diketahui sebelum memesan. Kutipan kedua menunjukkan pengalaman keterlambatan pengantaran. Kutipan ketiga menunjukkan bahwa pihak katering pernah melakukan konfirmasi ulang kepada pelanggan untuk memastikan pesanan.

## 5.4 Temuan awal

### Temuan 1 — Pencatatan pesanan masih dilakukan melalui handphone.
Pemilik menerima pesanan melalui WhatsApp dan pelanggan yang datang langsung. Informasi pesanan yang dicatat meliputi nama pelanggan, tanggal pengantaran, dan jumlah porsi.
- **Bukti:** N1, pertanyaan 3–4.

### Temuan 2 — Perhitungan kebutuhan bahan belum seluruhnya memiliki takaran standar
Sayuran juga disebut sebagai bahan yang sering salah dihitung atau kurang.
- **Bukti:** N1, pertanyaan 7; N2, pertanyaan 2.

### Temuan 3 — Perhitungan kebutuhan bahan dan kegiatan belanja memiliki proses yang berbeda
Pembelanja menyampaikan bahwa kebutuhan bahan untuk setiap pesanan dihitung secara terpisah. Sementara itu, pemilik menyatakan bahwa kegiatan belanja dapat digabung apabila terdapat pesanan yang waktunya berdekatan.
- **Bukti:** N1, pertanyaan 8; N2, pertanyaan 4.

### Temuan 4 — Pernah terjadi keterlambatan pengantaran pesanan
Pelanggan pernah mengalami keterlambatan pengantaran nasi kotak untuk acara sekolah. Pesanan yang diminta tiba sebelum jam makan siang justru sampai setelah jam makan siang.
- **Bukti:** N3, pertanyaan 4.

### Temuan 5 — Pihak katering pernah melakukan konfirmasi ulang kepada pelanggan
Pada pesanan 50 porsi untuk acara Persami, pelanggan menyatakan bahwa pihak katering pernah menghubungi kembali untuk melakukan konfirmasi pesanan.
- **Bukti:** N3, pertanyaan 1 dan 5.

