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
    S(["Mulai"]) --> A["Tampilkan form pesanan"]
    A --> B["Masukkan namaPelanggan, idMenu, tanggalAntar, jumlahPorsi, dan porsiCadangan"]
    B --> C{"namaPelanggan terisi?"}

    C -- "Tidak" --> E1["Galat: Nama pelanggan wajib diisi"]
    C -- "Ya" --> D{"idMenu tersedia?"}

    D -- "Tidak" --> E2["Galat: Menu tidak tersedia"]
    D -- "Ya" --> F{"tanggalAntar terisi?"}

    F -- "Tidak" --> E3["Galat: Tanggal antar wajib diisi"]
    F -- "Ya" --> F1{"tanggalAntar minimal satu hari setelah hari ini?"}

    F1 -- "Tidak" --> E4["Galat: Tanggal antar minimal satu hari setelah hari ini"]
    F1 -- "Ya" --> G{"jumlahPorsi bilangan bulat dan minimal 5?"}

    G -- "Tidak" --> E5["Galat: Jumlah pesanan minimal 5 porsi"]
    G -- "Ya" --> H{"porsiCadangan bilangan bulat dan minimal 0?"}

    H -- "Tidak" --> E6["Galat: Porsi cadangan harus berupa bilangan bulat minimal 0"]
    H -- "Ya" --> I["Buat idPesanan baru"]

    I --> J{"idPesanan sudah digunakan?"}
    J -- "Ya" --> I
    J -- "Tidak" --> K["Simpan data pesanan ke PESANAN"]

    K --> L["Tampilkan pesan Pesanan berhasil disimpan"]
    L --> X(["Selesai"])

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

    JIKA tanggalAntar kosong MAKA
        KEMBALIKAN galat "Tanggal antar wajib diisi"
    AKHIR JIKA

    JIKA tanggalAntar < tanggalHariIni + 1 hari kalender MAKA
        KEMBALIKAN galat "Tanggal antar minimal satu hari setelah hari ini"
    AKHIR JIKA

    JIKA jumlahPorsi bukan bilangan bulat ATAU jumlahPorsi < 5 MAKA
        KEMBALIKAN galat "Jumlah pesanan minimal 5 porsi"
    AKHIR JIKA

    JIKA porsiCadangan bukan bilangan bulat ATAU porsiCadangan < 0 MAKA
        KEMBALIKAN galat "Porsi cadangan harus berupa bilangan bulat minimal 0"
    AKHIR JIKA

    BUAT idPesanan baru

    SELAMA idPesanan sudah digunakan dalam PESANAN
        BUAT idPesanan baru
    SELESAI SELAMA

    Simpan idPesanan, namaPelanggan, tanggalAntar,
    jumlahPorsi, porsiCadangan, dan idMenu
    ke dalam PESANAN

    Tampilkan pesan "Pesanan berhasil disimpan"

    KEMBALIKAN idPesanan

SELESAI
```

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K1 | `namaPelanggan kosong` | `Sistem menampilkan pesan nama pelanggan wajib diisi` | `Aturan validasi sistem` |
| K2 | `idMenu tidak dipilih atau tidak tersedia` | `Sistem menampilkan pesan menu tidak tersedia.` | `Model data MENU` |
| K3 | `jumlahPorsi kurang dari 5` | `Sistem menolak pesanan dan menampilkan pesan minimal 5 porsi` | `Data wawancara: minimum pesanan 5 porsi` |
| K4 | `tanggalAntar kurang dari H-1` | `Sistem menolak pesanan dan meminta tanggal antar minimal satu hari setelah hari ini` | `Data wawancara: batas pemesanan paling lambat H-1` |
| K5 | `Porsi cadangan negatif atau bukan bilangan bulat` | `Sistem menolak input dan menampilkan pesan "Porsi cadangan harus berupa bilangan bulat minimal 0"` | `Aturan validasi sistem` |

### FW2 · `Kalkulator bahan baku dari jumlah porsi & menu`

**Input:** `idMenu (teks), jumlahPorsi (bilangan bulat), dan porsiCadangan (bilangan bulat).`

Data menu diambil dari entitas MENU, yaitu komposisiBahan, takaranPerPorsi, dan satuanBahan.

**Output:** `Daftar kebutuhan bahan baku berdasarkan menu dan total porsi (jumlahPorsi + porsiCadangan). Jika takaran tersedia, sistem menghitung kebutuhan bahan. Jika takaran belum tersedia, sistem menampilkan nama bahan beserta pemberitahuan bahwa takaran belum tersedia.`

**Flowchart**

```mermaid

flowchart TD
    S(["Mulai"]) --> A["Tampilkan form kalkulator bahan baku"]
    A --> B["Masukkan idMenu, jumlahPorsi, dan porsiCadangan"]

    B --> C{"idMenu terisi?"}
    C -- "Tidak" --> E["Galat: Menu wajib dipilih"]
    C -- "Ya" --> D{"jumlahPorsi bilangan bulat dan minimal 5?"}

    D -- "Tidak" --> E1["Galat: Jumlah pesanan minimal 5 porsi"]
    D -- "Ya" --> F{"porsiCadangan bilangan bulat dan minimal 0?"}

    F -- "Tidak" --> E2["Galat: Porsi cadangan harus berupa bilangan bulat minimal 0"]
    F -- "Ya" --> G["Cari data MENU berdasarkan idMenu"]

    G --> H{"Menu ditemukan?"}
    H -- "Tidak" --> E3["Galat: Menu tidak tersedia"]
    H -- "Ya" --> I["Hitung totalPorsi = jumlahPorsi + porsiCadangan"]

    I --> J1{"komposisiBahan kosong?"}

    J1 -- "Ya" --> E4["Galat: Komposisi bahan belum tersedia"]
    J1 -- "Tidak" --> J["Buat daftarKebutuhanBahan kosong dan indeks = 0"]

    J --> K{"Masih ada bahan yang belum diperiksa?"}

    K -- "Tidak" --> O["Tampilkan daftarKebutuhanBahan"]
    O --> X(["Selesai"])

    K -- "Ya" --> L["Ambil bahan = komposisiBahan[indeks]"]
    L --> M{"takaranPerPorsi[indeks] dan satuanBahan[indeks] tersedia serta tidak NULL?"}

    M -- "Ya" --> N["Hitung kebutuhanBahan = takaranPerPorsi[indeks] x totalPorsi"]
    M -- "Tidak" --> P["Catat bahan dengan keterangan Takaran belum tersedia"]

    N --> Q["Tambahkan entri bahan ke daftarKebutuhanBahan"]
    P --> Q
    Q --> R["indeks = indeks + 1"]
    R --> K

    E --> X
    E1 --> X
    E2 --> X
    E3 --> X
    E4 --> X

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

    JIKA jumlahPorsi bukan bilangan bulat ATAU jumlahPorsi < 5 MAKA
        KEMBALIKAN galat "Jumlah pesanan minimal 5 porsi"
    AKHIR JIKA

    JIKA porsiCadangan bukan bilangan bulat ATAU porsiCadangan < 0 MAKA
        KEMBALIKAN galat "Porsi cadangan harus berupa bilangan bulat minimal 0"
    AKHIR JIKA

    Cari data MENU berdasarkan idMenu

    JIKA menu tidak ditemukan MAKA
        KEMBALIKAN galat "Menu tidak tersedia"
    AKHIR JIKA

    totalPorsi = jumlahPorsi + porsiCadangan

    JIKA menu.komposisiBahan kosong MAKA
        KEMBALIKAN galat "Komposisi bahan belum tersedia"
    AKHIR JIKA

    daftarKebutuhanBahan = daftar kosong
    indeks = 0

    SELAMA indeks < jumlah elemen menu.komposisiBahan

        bahan = menu.komposisiBahan[indeks]

        JIKA indeks tersedia pada menu.takaranPerPorsi
        DAN indeks tersedia pada menu.satuanBahan MAKA

            JIKA menu.takaranPerPorsi[indeks] tidak NULL
            DAN menu.satuanBahan[indeks] tidak NULL MAKA

                kebutuhanBahan = menu.takaranPerPorsi[indeks] * totalPorsi

                Tambahkan bahan, kebutuhanBahan,
                dan menu.satuanBahan[indeks]
                ke daftarKebutuhanBahan

            SELAIN ITU

                Tambahkan bahan dan keterangan
                "Takaran belum tersedia"
                ke daftarKebutuhanBahan

            AKHIR JIKA

        SELAIN ITU

            Tambahkan bahan dan keterangan
            "Takaran belum tersedia"
            ke daftarKebutuhanBahan

        AKHIR JIKA

        indeks = indeks + 1

    SELESAI SELAMA

    Tampilkan daftarKebutuhanBahan

    KEMBALIKAN daftarKebutuhanBahan

SELESAI

```

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K6 | `idMenu tidak ditemukan dalam MENU` | `Sistem menampilkan pesan "Menu tidak tersedia"` | `Model data MENU` |
| K7 | `jumlahPorsi kurang dari 5` | `Sistem menolak perhitungan dan menampilkan pesan minimal 5 porsi` | `Data wawancara` |
| K8 | `porsiCadangan negatif atau bukan bilangan bulat` | `Sistem menolak input dan meminta bilangan bulat minimal 0` | `Aturan validasi sistem` |
| K9 | `Takaran salah satu bahan belum tersedia` | `Sistem menampilkan nama bahan dan pemberitahuan takaran belum tersedia tanpa mengarang jumlah kebutuhan` | `Data wawancara: takaran resep lengkap tidak diberikan` |
| K10 | `Semua takaran bahan belum tersedia` | `Sistem menampilkan seluruh nama bahan dengan keterangan "Takaran belum tersedia" dan memberi tahu bahwa kebutuhan bahan belum dapat dihitung secara pasti` |  `Data wawancara` |
| K11 | `Input valid dan terdapat bahan dengan takaran tersedia` | `Sistem menghitung kebutuhan bahan yang takarannya tersedia dan memberi tanda pada bahan yang belum memiliki takaran` | `Aturan proses sistem` |
| K12 | `jumlahPorsi = 5 dan porsiCadangan = 0` | `Sistem menerima input karena jumlah pesanan tepat pada batas minimum dan porsi cadangan boleh 0` | `Data wawancara dan aturan validasi sistem` |

Uji tangan (FW2 — Kalkulator Bahan Baku)
Di dokumen 03, kamu sudah memberikan contoh nilai:

| Atribut | Nilai |
|---|---|
| idMenu | `MENU001` |
| namaMenu | `Ayam goreng` |
| komposisiBahan | `["beras"]` |
| takaranPerPorsi | `[0.2]` |
| satuanBahan | `["Liter"]` |
| jumlahPorsi | `20` |
| porsiCadangan | `0` |

Perhitungan:

\[
totalPorsi = 20 + 0 = 20
\]

\[
kebutuhanBeras = 0{,}2 \times 20 = 4 \text{ Liter}
\]

Tabel proses uji tangan

| Langkah | Proses | Nilai/perhitungan | Hasil |
|---|---|---|---|
| 1 | `Validasi idMenu` | `MENU001` | `Menu ditemukan` |
| 2 | `Validasi jumlahPorsi` | `20 >= 5` | `Valid` |
| 3 | `Validasi porsiCadangan` | `0 >= 0` | `Valid` |
| 4 | `Hitung totalPorsi` | `20 + 0` | `20 porsi` | 
| 5 | `Ambil data bahan` | `komposisiBahan[0]` | `Beras` |
| 6 | `Periksa ketersediaan indeks takaran dan satuan` | `Indeks 0 tersedia` | `Valid` |
| 7 | `Periksa nilai takaran dan satuan` | `0,2 dan Liter` | `Takaran tersedia` |
| 8 | `Hitung kebutuhan bahan` | `0,2 × 20` | `4 liter` |
| 9 | `Tambahkan hasil ke daftar` | `Beras, 4, Liter` | `Hasil tersimpan` |
| 10 | `Perbarui indeks` | `0 + 1` | `Indeks = 1` | 
| 11 | `Periksa apakah masih ada bahan` | `1 < 1` | `Tidak` |
| 12 | `Tampilkan daftar kebutuhan bahan` | `Beras = 4 Liter` | `Daftar ditampilkan` |

Output:

Daftar Kebutuhan Bahan Baku

Nama menu: Ayam goreng
Total porsi: 20

Daftar kebutuhan bahan:
1. Beras: 4 Liter

Catatan:
Hasil merupakan perkiraan berdasarkan data wawancara.
Bahan lain yang belum memiliki takaran akan ditampilkan
dengan keterangan "Takaran belum tersedia".

Angka 0,2 liter tidak boleh dianggap sebagai standar resep resmi. Takaran telur, minyak, sayuran, atau bahan lain yang belum diberikan pemilik katering tetap ditandai belum tersedia.
