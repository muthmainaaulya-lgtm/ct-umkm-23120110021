# 04 · Algorithm Design: Flowchart dan Pseudocode per Fitur Wajib

**Minggu:** PTS−1 · **Dinilai di:** PTS, kriteria *Algorithm (flowchart + pseudocode)* (15 poin)

> [!TIP]
> **Pilar CT yang dilatih: Algorithm Design.** Setiap Fitur Wajib ditulis sebagai langkah yang cukup kaku untuk diterjemahkan ke kode, dan cukup jelas untuk dibaca pemilik UMKM. Bagian kasus tepi melatih **Evaluation**: kamu mencari di mana algoritmamu bisa salah sebelum kodenya ada.

## 1. Yang harus ada

Untuk **setiap** Fitur Wajib (FW1, FW2, dan seterusnya, sama dengan README bagian 5), ada empat bagian:

- [ ] **Input dan output**: data apa yang masuk (nama atribut dari `03`) dan apa yang keluar, termasuk pesan galat.
- [ ] **1 flowchart Mermaid** dengan node `Mulai` dan `Selesai`, dan **minimal 1 keputusan** (belah ketupat) yang punya **tepat 2 cabang berlabel** (misalnya `Ya` dan `Tidak`).
- [ ] **Pseudocode** yang memakai **nama atribut yang sama persis** dengan model data di `03`.
- [ ] **Minimal 1 kasus tepi**, dengan hasil yang diharapkan.

Ditambah satu bagian untuk seluruh file:

- [ ] **1 uji tangan** untuk FW yang paling rumit: satu contoh input yang kamu jalankan sendiri baris demi baris sampai keluar output.

## 2. Cara mengerjakan

### 2.1 Aturan pseudocode

- Kata kunci: `JIKA ... MAKA ... SELAIN ITU`, `UNTUK SETIAP ... DALAM ...`, `SELAMA`, `KEMBALIKAN`. Nama proses ditulis `NAMA_PROSES(input)`.
- Satu langkah satu baris. Isi blok ditulis menjorok.
- Tidak ada kata yang tidak bisa diprogram: "secukupnya", "segera", "biasanya", "kalau perlu".
- Angka aturan ditulis jelas, dan asalnya ada di `03` (misalnya `estimasiHari` dari pola P2).

### 2.2 Aturan flowchart

- Oval untuk mulai dan selesai: `S(["Mulai"])`. Kotak untuk langkah: `A["Hitung total"]`. Belah ketupat untuk keputusan: `D{"Stok kurang dari 5?"}`.
- Setiap keputusan punya tepat 2 cabang berlabel: `D -- "Ya" --> ...` dan `D -- "Tidak" --> ...`. Cabang tanpa label adalah tempat bug bersembunyi.
- Perulangan digambar sebagai panah yang kembali ke keputusan sebelumnya.
- Label selalu diberi tanda kutip, dan jangan memakai `end` sebagai ID node.

### 2.3 Mencari kasus tepi

Bug paling sering muncul di batas, bukan di tengah. Tanyakan untuk setiap input:

- Bagaimana kalau kosong, nol, atau negatif?
- Bagaimana kalau tepat di batas aturan, dan satu langkah di luar batas?
- Bagaimana kalau datanya sangat banyak atau sangat besar?
- Bagaimana kalau ada dua pilihan sekaligus, atau data yang sama dimasukkan dua kali?
- Bagaimana kalau hasilnya jatuh di hari libur atau jam tutup?

Kasus tepi di sini menjadi bahan kasus uji di `05-testing.md`.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto**. **Data fiktif untuk keperluan pembelajaran.** Contoh ini hanya menunjukkan **satu** fitur (FW2), dan FW2 juga dipilih untuk uji tangan karena paling rumit. File milikmu memuat empat bagian untuk **setiap** FW, ditambah satu uji tangan.

### FW2 · Janji ambil otomatis

**Input:** `tglMasuk` (tanggal), `kodePekerjaan` (daftar kode), tabel `JENIS_PEKERJAAN` (`kode`, `estimasiHari`).
**Output:** `janjiAmbil` (tanggal), atau pesan galat. Kios tutup hari Minggu, jadi lama pengerjaan dihitung dalam hari kerja.

**Flowchart**

```mermaid
flowchart TD
    S(["Mulai"]) --> I["Baca tglMasuk dan kodePekerjaan"]
    I --> D1{"kodePekerjaan kosong?"}
    D1 -- "Ya" --> E1["Tampilkan galat: Pilih minimal satu pekerjaan"]
    E1 --> X(["Selesai"])
    D1 -- "Tidak" --> L0["lama ← 0"]
    L0 --> D2{"Masih ada kode yang belum dicek?"}
    D2 -- "Ya" --> D3{"Kode ada di JENIS_PEKERJAAN?"}
    D3 -- "Tidak" --> E2["Tampilkan galat: Pekerjaan tidak dikenal"]
    E2 --> X
    D3 -- "Ya" --> M["lama ← MAKS(lama, estimasiHari)"]
    M --> D2
    D2 -- "Tidak" --> J0["janjiAmbil ← tglMasuk; sisa ← lama"]
    J0 --> D4{"sisa > 0?"}
    D4 -- "Ya" --> J1["janjiAmbil ← janjiAmbil + 1 hari"]
    J1 --> D5{"janjiAmbil hari Minggu?"}
    D5 -- "Ya" --> D4
    D5 -- "Tidak" --> J2["sisa ← sisa - 1"]
    J2 --> D4
    D4 -- "Tidak" --> O["Tampilkan janjiAmbil"]
    O --> X
```

**Pseudocode**

```text
HITUNG_JANJI_AMBIL(tglMasuk, kodePekerjaan, JENIS_PEKERJAAN)
  JIKA kodePekerjaan kosong MAKA
    KEMBALIKAN galat "Pilih minimal satu pekerjaan"
  lama ← 0
  UNTUK SETIAP kode DALAM kodePekerjaan
    JIKA kode tidak ada di JENIS_PEKERJAAN MAKA
      KEMBALIKAN galat "Pekerjaan tidak dikenal: " + kode
    lama ← MAKS(lama, JENIS_PEKERJAAN[kode].estimasiHari)
  janjiAmbil ← tglMasuk
  sisa ← lama
  SELAMA sisa > 0
    janjiAmbil ← janjiAmbil + 1 hari
    JIKA janjiAmbil bukan hari Minggu MAKA
      sisa ← sisa - 1
  KEMBALIKAN janjiAmbil
```

`MAKS`, bukan jumlah: jam T11 (mesin dan kaca) selesai dalam 4 hari kerja, sama dengan lama mesin saja. Cek ke data `01`: dengan aturan ini, 20 dari 20 tiket contoh selesai paling lambat pada janji ambilnya.

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K1 | `kodePekerjaan` kosong | Galat "Pilih minimal satu pekerjaan"; tiket tidak disimpan | FW1: setiap tiket memuat pekerjaan |
| K2 | Masuk Sabtu, pekerjaan `KCA` (1 hari) | `janjiAmbil` = Senin, Minggu dilewati | Kios tutup Minggu (`01`) |
| K3 | Pekerjaan `MSN` dan `KCA` sekaligus | `lama` = 4, bukan 5 | Pola P2 dan tiket T11 |

**Uji tangan (FW2, fitur paling rumit):** masuk Rabu, `kodePekerjaan` = `["MSN", "KCA"]`

| Langkah | `lama` | `janjiAmbil` | `sisa` |
|---|---|---|---|
| Kode `MSN`: MAKS(0, 4) | 4 | | |
| Kode `KCA`: MAKS(4, 1) | 4 | | |
| Mulai hitung hari | 4 | Rabu | 4 |
| +1 hari | 4 | Kamis | 3 |
| +1 hari | 4 | Jumat | 2 |
| +1 hari | 4 | Sabtu | 1 |
| +1 hari, Minggu dilewati | 4 | Minggu | 1 |
| +1 hari | 4 | Senin | 0 |

Output: `janjiAmbil` = **Senin**.

## 4. Cek sebelum commit

- [ ] Setiap FW di README punya bagian di file ini.
- [ ] Setiap flowchart punya Mulai, Selesai, dan keputusan dengan dua cabang berlabel, serta tampil sebagai gambar di github.com.
- [ ] Nama atribut di pseudocode sama persis dengan model data di `03`.
- [ ] Setiap FW punya minimal 1 kasus tepi, dan ada 1 uji tangan untuk FW paling rumit yang sudah kujalankan sendiri.
- [ ] Langkah dan keputusan di flowchart sama dengan pseudocode-nya (cek diri, supaya kode nanti tidak bingung mengikuti yang mana).

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

Salin blok FW di bawah ini sekali untuk setiap FW. Nomori kasus tepi berurutan di seluruh file (K1, K2, dan seterusnya). Uji tangan ditulis sekali saja, di bagian paling bawah.

### FW1 · `Form Pesanan`

**Input:** `namaPelanggan (teks), idMenu (teks), tanggalAntar (tanggal), jumlahPorsi (bilangan bulat), dan porsiCadangan (bilangan bulat).`
**Output:** `Data pesanan berhasil disimpan ke entitas PESANAN dengan idPesanan unik. Sistem menampilkan pesan konfirmasi jika penyimpanan berhasil. Jika input tidak valid, sistem menampilkan pesan kesalahan sesuai penyebabnya.`

**Flowchart**

```mermaid

flowchart TD
    S(["Mulai"]) --> I["Tampilkan form pesanan"]
    I --> A["Masukkan namaPelanggan, idMenu, tanggalAntar, jumlahPorsi, dan porsiCadangan"]

    A --> V1{"namaPelanggan terisi?"}
    V1 -- "Tidak" --> E1["Tampilkan galat: nama pelanggan wajib diisi"]
    V1 -- "Ya" --> V2{"idMenu tersedia dalam MENU?"}

    V2 -- "Tidak" --> E2["Tampilkan galat: menu tidak tersedia"]
    V2 -- "Ya" --> V3{"jumlahPorsi bilangan bulat dan minimal 5?"}

    V3 -- "Tidak" --> E3["Tampilkan galat: jumlah pesanan minimal 5 porsi"]
    V3 -- "Ya" --> V4{"porsiCadangan bilangan bulat dan minimal 0?"}

    V4 -- "Tidak" --> E4["Tampilkan galat: porsi cadangan tidak valid"]
    V4 -- "Ya" --> V5{"tanggalAntar terisi?"}

    V5 -- "Tidak" --> E5["Tampilkan galat: tanggal antar wajib diisi"]
    V5 -- "Ya" --> V6{"tanggalAntar >= tanggalHariIni + 1 hari kalender?"}

    V6 -- "Tidak" --> E6["Tampilkan galat: tanggal antar minimal satu hari setelah hari ini"]
    V6 -- "Ya" --> P["Buat idPesanan baru"]

    P --> D{"idPesanan sudah digunakan?"}
    D -- "Ya" --> P
    D -- "Tidak" --> Q["Simpan data ke PESANAN"]

    Q --> O["Tampilkan konfirmasi pesanan berhasil"]
    O --> X(["Selesai"])

    E1 --> X
    E2 --> X
    E3 --> X
    E4 --> X
    E5 --> X
    E6 --> X
```

**Pseudocode**

```text
PROSES_INPUT_PESANAN(namaPelanggan, idMenu, tanggalAntar, jumlahPorsi, porsiCadangan)

    Tampilkan form pesanan

    Minta pengguna mengisi namaPelanggan
    Minta pengguna memilih idMenu
    Minta pengguna mengisi tanggalAntar
    Minta pengguna mengisi jumlahPorsi
    Minta pengguna mengisi porsiCadangan

    JIKA namaPelanggan kosong MAKA
        KEMBALIKAN galat "Nama pelanggan wajib diisi"
    AKHIR JIKA

    JIKA idMenu kosong ATAU idMenu tidak ditemukan dalam MENU MAKA
        KEMBALIKAN galat "Menu tidak tersedia"
    AKHIR JIKA

    JIKA jumlahPorsi bukan bilangan bulat ATAU jumlahPorsi kurang dari 5 MAKA
        KEMBALIKAN galat "Jumlah pesanan minimal 5 porsi"
    AKHIR JIKA

    JIKA porsiCadangan bukan bilangan bulat ATAU porsiCadangan kurang dari 0 MAKA
        KEMBALIKAN galat "Porsi cadangan harus berupa bilangan bulat minimal 0"
    AKHIR JIKA

    JIKA tanggalAntar kosong MAKA
        KEMBALIKAN galat "Tanggal antar wajib diisi"
    AKHIR JIKA

    JIKA tanggalAntar < tanggalHariIni + 1 hari kalender MAKA
        KEMBALIKAN galat "Tanggal antar minimal satu hari setelah hari ini"
    AKHIR JIKA

    BUAT idPesanan baru

    SELAMA idPesanan sudah digunakan dalam PESANAN
        BUAT idPesanan baru
    SELESAI SELAMA

    Simpan idPesanan, namaPelanggan, tanggalAntar, jumlahPorsi, porsiCadangan, dan idMenu ke dalam PESANAN

    Tampilkan pesan "Pesanan berhasil disimpan"

    KEMBALIKAN idPesanan

SELESAI
```

Catatan:
tanggalHariIni merupakan tanggal sistem saat proses pemesanan dilakukan,
bukan atribut yang disimpan dalam entitas PESANAN.

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K1 | `namaPelanggan kosong` | `Sistem menampilkan pesan nama pelanggan wajib diisi` | `Aturan validasi sistem` |
| K2 | `idMenu tidak dipilih atau tidak tersedia` | `Sistem menampilkan pesan menu tidak tersedia.` | `Data model MENU` |
| K3 | `jumlahPorsi kurang dari 5` | `Sistem menolak pesanan dan menampilkan pesan minimal 5 porsi` | `Data wawancara: minimum pesanan 5 porsi` |
| K4 | `tanggalAntar < tanggalHariIni + 1 hari kalender` | `Sistem menolak pesanan dan meminta tanggal antar minimal satu hari setelah tanggal hari ini` | `Data wawancara: pemesanan dilakukan paling lambat H-1` |
| K5 | `Porsi cadangan negatif atau bukan bilangan bulat` | `Sistem menolak input dan menampilkan pesan  "Porsi cadangan harus berupa bilangan bulat minimal 0"` | `Aturan validasi sistem` |
| K6 | `tanggalAntar kosong` | `Sistem menolak pesanan dan menampilkan pesan tanggal antar wajib diisi` | `Aturan validasi sistem` |

### FW2 · `Kalkulator Bahan Baku`

**Input:** `idMenu (teks), jumlahPorsi (bilangan bulat), dan porsiCadangan (bilangan bulat).`

Data menu diambil dari entitas MENU, yaitu komposisiBahan, takaranPerPorsi, dan satuanBahan.

**Output:** `Daftar kebutuhan bahan baku berdasarkan menu dan total porsi (jumlahPorsi + porsiCadangan). Sistem menghitung kebutuhan bahan yang memiliki takaran dan satuan tersedia. Bahan yang takarannya belum tersedia ditampilkan dengan keterangan "Takaran belum tersedia". Jika semua takaran belum tersedia, sistem menampilkan pemberitahuan
bahwa kebutuhan bahan belum dapat dihitung secara pasti.`

**Flowchart**

```mermaid
flowchart TD
    S(["Mulai"]) --> I["Tampilkan form kalkulator bahan baku"]
    I --> A["Masukkan idMenu, jumlahPorsi, dan porsiCadangan"]

    A --> V1{"idMenu terisi?"}
    V1 -- "Tidak" --> E1["Tampilkan galat: Menu wajib dipilih"]
    V1 -- "Ya" --> V2{"jumlahPorsi bilangan bulat dan minimal 5?"}

    V2 -- "Tidak" --> E2["Tampilkan galat: Jumlah pesanan minimal 5 porsi"]
    V2 -- "Ya" --> V3{"porsiCadangan bilangan bulat dan minimal 0?"}

    V3 -- "Tidak" --> E3["Tampilkan galat: Porsi cadangan tidak valid"]
    V3 -- "Ya" --> M["Cari data MENU berdasarkan idMenu"]

    M --> D{"Menu ditemukan?"}
    D -- "Tidak" --> E4["Tampilkan galat: Menu tidak tersedia"]
    D -- "Ya" --> C{"komposisiBahan tersedia?"}

    C -- "Tidak" --> E5["Tampilkan galat: Komposisi bahan menu belum tersedia"]
    C -- "Ya" --> P["Hitung totalPorsi = jumlahPorsi + porsiCadangan"]

    P --> L["Siapkan daftarKebutuhanBahan, indeks = 0, dan jumlahBahanDapatDihitung = 0"]
    L --> N{"Masih ada bahan yang belum diperiksa?"}

    N -- "Tidak" --> Z{"jumlahBahanDapatDihitung = 0?"}
    Z -- "Ya" --> W["Tampilkan pemberitahuan kebutuhan bahan belum dapat dihitung secara pasti"]
    Z -- "Tidak" --> O["Tampilkan daftar kebutuhan bahan"]
    W --> O
    O --> X(["Selesai"])

    N -- "Ya" --> B["Ambil bahan pada indeks yang sama"]
    B --> T{"Indeks takaran dan satuan tersedia serta nilainya bukan NULL?"}

    T -- "Ya" --> H["Hitung kebutuhanBahan = takaranPerPorsi x totalPorsi"]
    H --> R["Tambahkan hasil ke daftar dan naikkan jumlahBahanDapatDihitung"]
    R --> J["Naikkan indeks = indeks + 1"]

    T -- "Tidak" --> U["Catat bahan: Takaran belum tersedia"]
    U --> J
    J --> N

    E1 --> X
    E2 --> X
    E3 --> X
    E4 --> X
    E5 --> X
```

**Pseudocode**

```text

PROSES_HITUNG_BAHAN(idMenu, jumlahPorsi, porsiCadangan)

    Tampilkan form kalkulator bahan baku

    Minta pengguna memilih idMenu
    Minta pengguna memasukkan jumlahPorsi
    Minta pengguna memasukkan porsiCadangan

    JIKA idMenu kosong MAKA
        KEMBALIKAN galat "Menu wajib dipilih"
    AKHIR JIKA

    JIKA jumlahPorsi bukan bilangan bulat ATAU jumlahPorsi kurang dari 5 MAKA
        KEMBALIKAN galat "Jumlah pesanan minimal 5 porsi"
    AKHIR JIKA

    JIKA porsiCadangan bukan bilangan bulat ATAU porsiCadangan kurang dari 0 MAKA
        KEMBALIKAN galat "Porsi cadangan harus berupa bilangan bulat minimal 0"
    AKHIR JIKA

    menu ← CARI data MENU berdasarkan idMenu

    JIKA menu tidak ditemukan MAKA
        KEMBALIKAN galat "Menu tidak tersedia"
    AKHIR JIKA

    JIKA menu.komposisiBahan kosong MAKA
        KEMBALIKAN galat "Komposisi bahan menu belum tersedia"
    AKHIR JIKA

    totalPorsi ← jumlahPorsi + porsiCadangan
    daftarKebutuhanBahan ← daftar kosong
    indeks ← 0
    jumlahBahanDapatDihitung ← 0

    SELAMA indeks kurang dari jumlah elemen menu.komposisiBahan

        bahan ← menu.komposisiBahan[indeks]

        JIKA indeks < jumlah elemen menu.takaranPerPorsi DAN indeks < jumlah elemen menu.satuanBahan MAKA

            JIKA menu.takaranPerPorsi[indeks] tidak NULL DAN menu.satuanBahan[indeks] tidak NULL MAKA

                kebutuhanBahan ← menu.takaranPerPorsi[indeks] * totalPorsi

                Tambahkan bahan, kebutuhanBahan, dan menu.satuanBahan[indeks] ke daftarKebutuhanBahan

                jumlahBahanDapatDihitung ← jumlahBahanDapatDihitung + 1

            SELAIN ITU

                Tambahkan bahan dan keterangan "Takaran belum tersedia" ke daftarKebutuhanBahan

            AKHIR JIKA

        SELAIN ITU

            Tambahkan bahan dan keterangan "Takaran belum tersedia" ke daftarKebutuhanBahan

        AKHIR JIKA

        indeks ← indeks + 1

    SELESAI SELAMA

    JIKA jumlahBahanDapatDihitung = 0 MAKA
        Tampilkan pesan "Kebutuhan bahan belum dapat dihitung secara pasti"
    AKHIR JIKA

    Tampilkan daftarKebutuhanBahan

    KEMBALIKAN daftarKebutuhanBahan

SELESAI

```

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K7 | `idMenu kosong` | `Sistem menampilkan pesan menu wajib dipilih` | `Aturan validasi sistem` |
| K8 | `idMenu tidak ditemukan dalam MENU` | `Sistem menampilkan pesan menu tidak tersedia` | `Data model MENU` |
| K9 | `jumlahPorsi kurang dari 5` | `Sistem menolak perhitungan dan menampilkan pesan minimal 5 porsi` | `Data wawancara: minimum pesanan 5 porsi` |
| K10 | `porsiCadangan negatif atau bukan bilangan bulat` | `Sistem menolak input dan meminta bilangan bulat minimal 0` | `Aturan validasi sistem` |
| K11 | `Takaran salah satu bahan belum tersedia` | `Sistem menampilkan nama bahan dan pemberitahuan takaran belum tersedia tanpa mengarang jumlah kebutuhan` | `Data wawancara: pemilik katering tidak memberikan takaran resep lengkap` |
| K12 | `Semua takaran bahan belum tersedia` | `Sistem memberi tahu bahwa kebutuhan bahan belum dapat dihitung secara pasti` | `Data wawancara: pemilik katering tidak memberikan takaran resep lengkap` |
| K13 | `Input valid dan terdapat bahan dengan takaran tersedia` | `Sistem menghitung kebutuhan bahan yang takarannya tersedia dan memberi tanda pada bahan yang belum memiliki takaran` | `Aturan proses sistem` |
| K14 | `jumlahPorsi = 5 dan porsiCadangan = 0` | `Sistem menerima input karena jumlah pesanan tepat pada batas minimum dan porsi cadangan boleh 0` | `Data wawancara dan aturan validasi sistem` |

Uji tangan (FW2 — Kalkulator Bahan Baku)
Di dokumen 03, kamu sudah memberikan contoh nilai:

| Atribut | Nilai | 
|---|---|---|---|
| idMenu | `MENU001` |
| namaMenu | `Ayam goreng` |
| komposisiBahan | `["beras"]` |
| takaranPerPorsi | `[0.2]` |
| satuanBahan | `["Liter"]` |
| jumlahPorsi | `20` |
| porsiCadangan | `0` |

Catatan: nilai 0,2 liter merupakan perkiraan berdasarkan keterangan pemilik katering, yaitu sekitar 4 liter beras untuk 20 porsi. Nilai tersebut bukan standar resep resmi.

Tabel proses uji tangan

| Langkah | Proses | Hasil |
|---|---|---|---|
| 1 | `Periksa idMenu` | `AMENU001 terisi` |
| 2 | `Periksa jumlahPorsi` | `20, bilangan bulat dan minimal 5` |
| 3 | `Periksa porsiCadangan` | `0, bilangan bulat dan minimal 0` |
| 4 | `	Cari idMenu dalam MENU` | `MENU001 ditemukan` |
| 5 | `Hitung totalPorsi = jumlahPorsi + porsiCadangan` | `20 + 0 = 20` |
| 6 | `Buat daftarKebutuhanBahan kosong dan indeks = 0` | `Daftar kosong, indeks 0` |
| 7 | `Ambil komposisiBahan[0]` | `beras` |
| 8 | `Periksa ketersediaan takaranPerPorsi[0] dan satuanBahan[0]` | `Keduanya tersedia dan bukan NULL` |
| 9 | `Hitung kebutuhanBahan = 0.2 × 20` | `4` |
| 10 | `Tambahkan hasil ke daftarKebutuhanBahan` | `beras, 4 Liter` |
| 11 | `Tambahkan indeks = indeks + 1` | `Indeks menjadi 1` |
| 12 | `Periksa apakah masih ada bahan` | `Tidak, karena hanya ada satu bahan` |
| 13 | `Buat daftarKebutuhanBahan kosong dan indeks = 0` | `Daftar kosong, indeks 0` | `Beras: 4 Liter` |

Output:

Daftar Kebutuhan Bahan Baku

Nama bahan : Beras
Kebutuhan  : 4 Liter

Catatan:
Hasil merupakan perkiraan berdasarkan data wawancara.
Bahan lain yang belum memiliki takaran akan ditampilkan
dengan keterangan "Takaran belum tersedia".
