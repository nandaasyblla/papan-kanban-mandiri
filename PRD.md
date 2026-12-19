# Product Requirements Document (PRD) — Papan Kanban Tugas Mandiri

## 1. Tujuan Produk

Membangun aplikasi manajemen tugas praktikum berbasis React untuk mencatat tugas
berprioritas, memfilter status pengerjaan, dan menyimpan data secara otomatis di browser.

## 2. Pembagian Modul Fitur (Iteratif)

### Iterasi 1: `src/components/TaskForm.jsx` (Fondasi Awal)

- Input teks judul tugas (`title`), wajib diisi, maksimal 60 karakter.
- Dropdown prioritas (`priority`): `"Rendah"`, `"Sedang"`, atau `"Tinggi"`.
- Tombol submit nonaktif (`disabled`) jika judul kosong atau lebih dari 60 karakter.
- Saat dikirim, memanggil prop `onAddTask(newTask)` lalu mengosongkan input.

### Iterasi 2: `src/components/TaskList.jsx` (Fitur Lanjutan via Pull Request)

- Menerima props: `tasks`, `onToggleTask`, dan `onDeleteTask`.
- Menyediakan 3 tombol filter lokal: `"Semua"`, `"Aktif"`, dan `"Selesai"`.
- Menampilkan badge warna prioritas (`Tinggi` merah, `Sedang` kuning, `Rendah` hijau).
- Menampilkan pesan informatif jika daftar tugas pada filter tersebut kosong.

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)

State array `tasks` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:

```json
{
  "id": 1734230000000,
  "title": "Menyusun dokumen PRD proyek",
  "priority": "Tinggi",
  "completed": false
}
```

## 4. Kriteria Penerimaan (Acceptance Criteria)

1. Pembaruan state array wajib immutable (`[...tasks, newTask]`, `.map()`, `.filter()`).
2. Data `tasks` tersimpan otomatis di `localStorage` dengan kunci `"kanban-mandiri-tasks"`.
3. Proyek lolos `npm run build` tanpa error maupun warning.

## Iterasi 3: Fitur Pencarian Tugas (Search Bar)

### Tujuan

Memudahkan pengguna menemukan tugas berdasarkan judul tugas yang telah disimpan.

### Spesifikasi Fungsional

1. Menyediakan input pencarian pada bagian daftar tugas.
2. Pencarian dilakukan berdasarkan properti `title`.
3. Pencarian tidak membedakan huruf besar dan kecil (case-insensitive).
4. Pencarian dapat digunakan bersamaan dengan filter Semua, Aktif, dan Selesai.
5. Jika input pencarian kosong, tampilkan seluruh tugas sesuai filter.
6. Jika tidak ditemukan tugas yang sesuai, tampilkan pesan:
   "Tugas tidak ditemukan."

### Kriteria Penerimaan

1. Pengguna dapat mencari tugas berdasarkan kata kunci judul.
2. Hasil pencarian diperbarui secara langsung ketika pengguna mengetik.
3. Pencarian tetap berjalan bersama filter status tugas.
4. Data tugas tidak berubah akibat proses pencarian.
5. Seluruh fitur sebelumnya tetap berfungsi.
6. Proyek berhasil menjalankan `npm run build` tanpa error maupun warning.
