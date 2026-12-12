# AI Prompt Journal

**Minggu:** sepanjang proyek, dari kickoff sampai PAS · **Dinilai di:** PTS, kriteria *AI Prompt Journal* (30 poin) dan PAS, kriteria *AI Prompt Journal lanjutan* (15 poin)

> [!TIP]
> **Pilar CT yang dilatih: Evaluation**, ditambah pilar apa pun yang sedang kamu kerjakan saat bertanya ke AI. AI boleh dipakai sebebasnya. Nilaimu datang dari **menemukan dan membuktikan** kesalahannya, bukan dari seberapa sering kamu bertanya.

## 1. Yang harus ada

**Sampai PTS (rilis `v-pts`)**

- [ ] **Minimal 5 entri**, termasuk **minimal 3 kesalahan AI** yang ditemukan dan dikoreksi dengan bukti (aturannya di bawah).

**Sampai PAS (rilis `v-pas`)**

- [ ] **Minimal 3 entri baru** setelah rilis `v-pts`, termasuk **minimal 1 kesalahan AI baru** yang ditemukan dan dikoreksi dengan bukti.

**Setiap entri** memuat tujuh bagian ini, dengan urutan ini: **Tanggal · Tujuan · Prompt · Ringkasan jawaban AI · Penilaian saya · Koreksi & alasan · Pilar CT.**

**Satu entri dihitung sebagai "kesalahan AI dikoreksi"** kalau memenuhi ketiganya:

1. Penilaian saya: `salah` atau `kurang`.
2. Koreksi & alasan menulis **jawaban yang benar** dan **bukti pemeriksaan** yang bisa diulang orang lain: output kode yang kamu jalankan, kode baris data dari `01` (misalnya T05), uji tangan, atau jawaban narasumber.
3. Koreksi itu **dipakai**: sebut file atau commit tempat hasil koreksinya ada.

Penilaian `salah` atau `kurang` tanpa bukti tidak dihitung sebagai kesalahan AI. Dosen boleh menanyakan entri mana pun saat tanya jawab PAS, jadi tulis hanya yang benar-benar kamu alami dan pahami.

Anjuran (tidak dinilai sebagai minimum): sebarkan entri PTS ke minimal 3 pilar CT berbeda, supaya AI dipakai di setiap tahap blueprint, bukan hanya untuk kode.

## 2. Cara mengerjakan

1. **Tulis entri saat itu juga**, bukan di akhir minggu. Prompt dan jawabannya cepat terlupa.
2. **Salin prompt persis** seperti yang kamu kirim. Sebut nama tool AI-nya di awal. Prompt yang sangat panjang boleh dipotong dengan `[...]`, asal bagian pentingnya tetap ada.
3. **Ringkas jawaban AI** dengan kalimatmu sendiri, maksimal 5 kalimat. Kode boleh ditempel kalau pendek.
4. **Periksa sebelum menilai.** Jalankan kodenya, hitung ulang dari datamu, atau telusuri pseudocode-nya dengan satu contoh. Jangan menilai `benar` hanya karena jawabannya terdengar meyakinkan.
5. **Pilih satu pilar CT** yang paling dilatih di entri itu: Decomposition, Pattern Recognition, Abstraction, Algorithm Design, atau Evaluation.
6. Isi tabel rekap di bagian 5 setiap kali menambah entri.

Kesalahan AI yang sering ditemukan mahasiswa:

- Salah menghitung dari tabel yang ditempel ("7 dari 20", padahal 5).
- Mengarang jawaban narasumber atau data yang terdengar masuk akal.
- Flowchart dengan keputusan yang hanya punya satu cabang, atau cabang tanpa label.
- Memakai nama atribut yang tidak ada di model datamu.
- Kode yang lulus untuk contoh biasa tetapi gagal di kasus tepi: input kosong, data dihapus, hari libur.
- Menyebut sumber atau angka statistik yang tidak bisa dicek.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto**. **Data fiktif untuk keperluan pembelajaran.** Contoh ini adalah satu entri fase PTS. Kesalahan AI-nya halus: kodenya berjalan tanpa error dan lulus untuk contoh biasa.

### J03 · Nomor tiket otomatis untuk FW1

**Tanggal:** `<tanggal sesi kerja>`, minggu PTS−1

**Tujuan:** Mendapatkan cara membuat nomor tiket berikutnya untuk FW1, lalu menuliskannya di pseudocode FW1.

**Prompt:**

> (tool AI: `<nama tool>`) Saya membuat aplikasi tiket servis jam untuk kios kecil. Data tiket disimpan di localStorage sebagai array objek dengan atribut noTiket, panggilan, ciriJam. Buatkan fungsi JavaScript buatNoTiket(daftarTiket) yang menghasilkan nomor tiket berikutnya dengan format D-001, D-002, dan seterusnya. Nomor tiket tidak boleh dipakai ulang.

**Ringkasan jawaban AI:** AI memberi fungsi yang mengambil panjang daftar tiket, menambah 1, lalu menambahkan nol di depan. Menurut AI, nomornya "selalu bertambah sehingga tidak akan dipakai ulang".

```js
function buatNoTiket(daftarTiket) {
  const urut = daftarTiket.length + 1;
  return "D-" + String(urut).padStart(3, "0");
}
```

**Penilaian saya:** salah

**Koreksi & alasan:**

Nomor hanya bertambah selama tidak ada tiket yang dihapus. Saya menyalin fungsi dari AI ke file `uji-tiket.js`, menambahkan tiga baris di bawah ini (satu tiket dihapus), lalu menjalankan `node uji-tiket.js`:

```js
let daftar = [{ noTiket: "D-001" }, { noTiket: "D-002" }, { noTiket: "D-003" }];
daftar = daftar.filter((t) => t.noTiket !== "D-002"); // D-002 dihapus (salah input)
console.log(buatNoTiket(daftar)); // nomor baru
```

Output: `D-003`. Nomor itu sudah dipakai jam lain. Di kios, label kertas D-003 masih terikat di jam lama, jadi dua jam berlabel sama: persis masalah jam tertukar di pola P3.

Ada dua cara memperbaiki, dan masing-masing sendirian masih bolong:

- "Nomor terbesar di data + 1": kalau tiket terakhir (D-003) yang dihapus, nomor D-003 keluar lagi.
- Penghitung `nomorTerakhir` yang hanya naik: kalau cadangan JSON diimpor di HP lain, penghitung di HP itu masih 0, jadi nomor D-001 keluar lagi padahal sudah ada di data.

Koreksinya memakai keduanya: nomor baru = yang terbesar di antara `nomorTerakhir` dan nomor di data, ditambah 1. `nomorTerakhir` disimpan di koleksi data yang sama (misalnya koleksi `pengaturan`), supaya ikut terekspor. Saya menjalankan `node koreksi-tiket.js`:

```js
const assert = require("node:assert");

// Versi koreksi: lanjut dari yang terbesar di antara penghitung dan nomor yang ada di data
function nomorDari(noTiket) {
  return Number(noTiket.slice(2)); // "D-017" menjadi 17
}

function buatNoTiket(daftarTiket, nomorTerakhir) {
  let terbesar = nomorTerakhir;
  for (const t of daftarTiket) {
    terbesar = Math.max(terbesar, nomorDari(t.noTiket));
  }
  const urut = terbesar + 1;
  return { noTiket: "D-" + String(urut).padStart(3, "0"), nomorTerakhir: urut };
}

const tiga = [{ noTiket: "D-001" }, { noTiket: "D-002" }, { noTiket: "D-003" }];

// 1. D-002 dihapus
let daftar = tiga.filter((t) => t.noTiket !== "D-002");
assert.strictEqual(buatNoTiket(daftar, 3).noTiket, "D-004");

// 2. Tiket terakhir (D-003) dihapus: nomor D-003 tidak boleh keluar lagi
daftar = tiga.filter((t) => t.noTiket !== "D-003");
assert.strictEqual(buatNoTiket(daftar, 3).noTiket, "D-004");

// 3. Cadangan diimpor di HP lain: penghitung di HP itu masih 0
assert.strictEqual(buatNoTiket(tiga, 0).noTiket, "D-004");

// 4. Lewat 999
assert.strictEqual(buatNoTiket([{ noTiket: "D-999" }], 999).noTiket, "D-1000");
assert.strictEqual(buatNoTiket([{ noTiket: "D-1000" }], 0).noTiket, "D-1001");

console.log("semua uji lulus");
```

Output: `semua uji lulus`. Keempat uji mewakili hapus di tengah, hapus tiket terakhir, impor di HP lain, dan nomor di atas 999. Koreksi ini dipakai di pseudocode FW1 (`04-algorithm.md`) dan menjadi kasus uji U01 di `05-testing.md`.

**Pilar CT:** Evaluation

## 4. Cek sebelum commit

- [ ] Setiap entri punya ketujuh bagian, dengan prompt yang disalin persis.
- [ ] Setiap penilaian `salah` atau `kurang` punya bukti pemeriksaan yang bisa diulang dan menyebut file atau commit tempat koreksinya dipakai.
- [ ] Tabel rekap sesuai dengan isi entri.
- [ ] Menjelang PTS: minimal 5 entri, termasuk 3 kesalahan AI dikoreksi. Menjelang PAS: minimal 3 entri baru, termasuk 1 kesalahan AI baru.

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

### Rekap

| Fase | Jumlah entri | Kesalahan AI dikoreksi (kode entri) | Pilar CT yang tercakup |
|---|---|---|---|
| PTS | `5` | `J01, J04, J05` | `Evaluation, Abstraction, Algorithm Design` |
| PAS | `<isi>` | `<isi>` | `<isi>` |

### Fase PTS

Salin blok di bawah ini untuk setiap entri. Nomori berurutan (J01, J02, dan seterusnya) dan lanjutkan nomornya di fase PAS.

#### J01 · `Memastikan kesesuaian nomor kasus UMKM`

**Tanggal:** `23 November–1 Desember 2026`, minggu `PTS−4`

**Tujuan:** `Memastikan nomor kasus UMKM yang digunakan sudah sesuai dengan ketentuan tugas dan README proyek sebelum melanjutkan pengerjaan dokumen.`

**Prompt:**

> (tool AI: `ChatGPT`) `Saya sedang mengerjakan tugas PTS Computational Thinking untuk proyek UMKM. Tolong periksa kesesuaian nomor kasus yang saya gunakan berdasarkan informasi tugas dan README. Proyek saya membahas Katering Rumahan (Nasi Kotak): Kalkulator Bahan Baku Pesanan. Bantu pastikan kasus yang benar dan jelaskan alasan pemilihannya.`

**Ringkasan jawaban AI:** `AI membantu mengidentifikasi kasus UMKM dan menjelaskan karakteristik permasalahan serta fitur yang perlu dibuat. Namun, informasi nomor kasus perlu dicocokkan kembali dengan dokumen README agar tidak terjadi kesalahan dalam menentukan kasus proyek.`

**Penilaian saya:** `Salah, karena AI sempat menyebutkan nomor kasus yang tidak sesuai dengan kasus yang sebenarnya saya kerjakan.`

**Koreksi & alasan:** `AI sebelumnya menyebutkan nomor kasus 6, sedangkan setelah saya memeriksa kembali README.md bagian 2 (Kasus) dan mencocokkannya dengan bank studi kasus pada panduan tugas, nomor kasus yang benar adalah 4, yaitu Katering Rumahan (Nasi Kotak): Kalkulator Bahan Baku Pesanan. Saya kemudian mengoreksi identitas kasus menjadi nomor 4 dan menggunakan kasus tersebut sebagai acuan dalam penyusunan dokumen proyek, termasuk README.md dan dokumen perancangan lainnya. Koreksi ini diterapkan pada README.md dan digunakan sebagai dasar pengerjaan dokumen PTS.`

**Pilar CT:** `Evaluation`

#### J02 · `Memeriksa kesesuaian data wawancara dan takaran bahan baku`

**Tanggal:** `1–2 Desember 2026`, minggu `PTS−4`

**Tujuan:** `Memastikan rancangan fitur kalkulator bahan baku pada docs/03-pattern-abstraction.md dan docs/04-algorithm.md sesuai dengan informasi yang benar-benar diberikan narasumber.`

**Prompt:**

> (tool AI: `ChatGPT`) `Tolong periksa rancangan proyek kalkulator bahan baku katering nasi kotak berdasarkan hasil wawancara narasumber. Pemilik katering tidak bersedia memberikan takaran resep atau jumlah bahan per porsi. Informasi yang tersedia hanya beras sekitar 4 liter untuk 20 porsi. Apakah saya boleh menggunakan 0,2 liter beras per porsi dan bagaimana menangani takaran bahan lain yang belum diketahui? Jangan membuat angka perkiraan yang tidak berasal dari wawancara.`

**Ringkasan jawaban AI:** `AI membantu menyusun rancangan perhitungan kebutuhan bahan baku berdasarkan jumlah porsi dan menu. Namun, rancangan tersebut harus diperiksa agar tidak menggunakan takaran bahan yang belum pernah diberikan oleh narasumber.`

**Penilaian saya:** `Benar, karena jawaban AI sudah sesuai dengan informasi hasil wawancara dan tidak menggunakan angka takaran bahan baku yang tidak diketahui.`

**Koreksi & alasan:** `Saya memeriksa kembali hasil wawancara N1 pada docs/01-data-lapangan.md, bagian 5.3 Narasumber N1, pertanyaan nomor 5. Pemilik katering menyampaikan bahwa kebutuhan beras untuk 20 porsi biasanya sekitar 4 liter dan masih tersisa sedikit. Berdasarkan informasi tersebut, saya menghitung 4 ÷ 20 = 0,2 liter beras per porsi. Angka tersebut merupakan hasil perhitungan dari keterangan narasumber, bukan takaran resep baku. Untuk bahan lain yang takarannya belum diketahui, saya menggunakan NULL dan sistem menampilkan keterangan "takaran belum tersedia". Rancangan tersebut digunakan dalam docs/03-pattern-abstraction.md dan docs/04-algorithm.md.`

**Pilar CT:** `Evaluation`

#### J03 · `Memeriksa abstraksi data MENU dan PESANAN`

**Tanggal:** `2 Desember 2026`, minggu `PTS−2`

**Tujuan:** `Memeriksa apakah atribut dan entitas dalam docs/03-pattern-abstraction.md sudah sesuai dengan kebutuhan aplikasi kalkulator bahan baku katering nasi kotak.`

**Prompt:**

> (tool AI: `ChatGPT`) `Tolong periksa dokumen pattern abstraction proyek katering nasi kotak saya. Saya menggunakan entitas MENU dan PESANAN. Periksa apakah atribut yang digunakan sudah sesuai dengan kebutuhan aplikasi kalkulator bahan baku. Pastikan atribut takaran bahan yang belum diketahui tidak diisi dengan angka asumsi.`

**Ringkasan jawaban AI:** `AI membantu memeriksa pola permasalahan dari hasil wawancara dan menyusun model data yang terdiri dari entitas MENU dan PESANAN. Model tersebut digunakan untuk menentukan informasi yang diperlukan dalam sistem.`

**Penilaian saya:** `Benar, karena model data yang disarankan sudah sesuai dengan kebutuhan aplikasi dan informasi hasil pengumpulan data.`

**Koreksi & alasan:** `Saya memeriksa kembali atribut pada model data dan memastikan setiap entitas memiliki fungsi yang sesuai dengan kebutuhan sistem. Entitas MENU memiliki atribut idMenu, namaMenu, komposisiBahan, takaranPerPorsi, dan satuanBahan. Entitas PESANAN memiliki atribut idPesanan, namaPelanggan, tanggalAntar, jumlahPorsi, porsiCadangan, dan idMenu sebagai foreign key. Atribut takaranPerPorsi dapat bernilai NULL apabila informasi takarannya belum tersedia berdasarkan hasil wawancara. Model data tersebut digunakan dalam docs/03-pattern-abstraction.md.`

**Pilar CT:** `Abstraction`

#### J04 · `Memeriksa algoritma fitur wajib pertama (FW1)`

**Tanggal:** `2 Desember 2026`, minggu `PTS−1`

**Tujuan:** `Memeriksa flowchart, pseudocode, dan tabel pengujian algoritma FW1 pada docs/04-algorithm.md, khususnya proses validasi form pesanan.`

**Prompt:**

> (tool AI: `ChatGPT`) `Tolong periksa flowchart dan pseudocode FW1 pada proyek katering nasi kotak saya. FW1 merupakan fitur form pesanan. Periksa urutan algoritma, validasi input, jumlah porsi minimal 5, porsi cadangan berupa bilangan bulat minimal 0, tanggal antar wajib diisi, dan ID pesanan harus unik. Berikan koreksi apabila ada langkah yang belum tepat.`

**Ringkasan jawaban AI:** `AI membantu memeriksa urutan langkah algoritma FW1, mulai dari menerima input pesanan, memeriksa kelengkapan data, melakukan validasi, hingga menyimpan pesanan. AI juga membantu mengidentifikasi kondisi input yang perlu ditolak.`

**Penilaian saya:** `Kurang, karena AI belum menjelaskan aturan validasi porsiCadangan secara lengkap, khususnya batas nilai minimum dan ketentuan bahwa input harus berupa bilangan bulat.`

**Koreksi & alasan:** `Saya memperbaiki aturan validasi porsiCadangan dengan menetapkan bahwa nilainya harus berupa bilangan bulat minimal 0. Artinya, nilai negatif dan nilai desimal harus ditolak oleh sistem, sedangkan nilai 0 dan bilangan bulat positif dapat diterima. Untuk membuktikan aturan tersebut, saya memeriksa kasus uji dengan nilai -1, 1.5, 0, dan 2. Hasil yang diharapkan adalah nilai -1 dan 1.5 ditolak, sedangkan nilai 0 dan 2 diterima. Pesan penolakan yang digunakan adalah "Porsi cadangan harus berupa bilangan bulat minimal 0". Koreksi ini diterapkan pada tabel pengujian algoritma FW1 di docs/04-algorithm.md.`

| No. | Input `porsiCadangan` | Hasil yang diharapkan | Keterangan |
|---|---:|---|---|
| 1 | -1 | Ditolak | Nilai negatif |
| 2 | 1.5 | Ditolak | Bukan bilangan bulat |
| 3 | 0 | Diterima | Nilai minimum |
| 4 | 2 | Diterima | Bilangan bulat positif |

Pesan penolakan yang digunakan adalah "Porsi cadangan harus berupa bilangan bulat minimal 0". Hasil pemeriksaan tersebut digunakan untuk memperbaiki tabel pengujian algoritma FW1 di docs/04-algorithm.md.

**Pilar CT:** `Evaluation`

#### J05 · `Memeriksa algoritma fitur wajib kedua (FW2)`

**Tanggal:** `2 Desember 2026`, minggu `PTS−1`

**Tujuan:** `Memastikan flowchart dan pseudocode FW2 pada docs/04-algorithm.md sudah menggambarkan proses perhitungan kebutuhan bahan baku berdasarkan jumlah porsi, porsi cadangan, dan ketersediaan takaran bahan.`

**Prompt:**

> (tool AI: `ChatGPT`) `Tolong periksa flowchart dan pseudocode FW2 pada proyek katering nasi kotak saya. FW2 merupakan fitur kalkulator kebutuhan bahan baku. Perhitungan menggunakan totalPorsi = jumlahPorsi + porsiCadangan. Takaran beras adalah 0,2 liter per porsi berdasarkan hasil wawancara, sedangkan takaran bahan lain yang tidak diketahui menggunakan NULL. Pastikan algoritma tidak menghasilkan perhitungan dari takaran yang belum tersedia dan berikan contoh uji tangan.`

**Ringkasan jawaban AI:** `AI membantu menyusun langkah perhitungan bahan baku dengan menggunakan total porsi yang terdiri dari jumlah porsi pesanan dan porsi cadangan. AI juga membantu menjelaskan penggunaan data komposisi bahan, takaran per porsi, dan satuan bahan.`

**Penilaian saya:** `Kurang, karena AI belum memperjelas bahwa ketersediaan takaran bahan harus diperiksa terlebih dahulu sebelum sistem melakukan perhitungan kebutuhan bahan baku.`

**Koreksi & alasan:** `Saya memperbaiki algoritma FW2 dengan menambahkan pemeriksaan nilai takaranPerPorsi sebelum melakukan perhitungan. Rumus totalPorsi = jumlahPorsi + porsiCadangan digunakan untuk mendapatkan jumlah porsi yang harus disiapkan. Jika takaranPerPorsi tersedia, sistem menghitung kebutuhan bahan menggunakan rumus kebutuhanBahan = totalPorsi × takaranPerPorsi. Sebaliknya, jika takaranPerPorsi bernilai NULL, sistem tidak melakukan perkalian dan menampilkan keterangan "takaran belum tersedia". Saya melakukan uji tangan menggunakan menu Ayam Goreng dengan jumlah pesanan 20 porsi, porsi cadangan 0, dan takaran beras 0,2 liter per porsi. Hasil perhitungan beras adalah 20 × 0,2 = 4 liter. Untuk bahan yang takarannya belum diketahui, sistem menampilkan "takaran belum tersedia". Koreksi ini diterapkan pada flowchart dan pseudocode FW2 di docs/04-algorithm.md.`

- Jumlah pesanan: 20 porsi.
- Porsi cadangan: 0.
- Takaran beras: 0,2 liter.
- Hasil: 4 liter.

**Pilar CT:** `Algorithm Design`

### Fase PAS

Entri setelah rilis `v-pts` ditulis di sini, dengan format yang sama.
