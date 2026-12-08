export const aplikasi = [
  {
    id: 'halo-apu-mobile',
    nama: 'Halo APU Mobile',
    platform: 'Mobile',
    bidang: 'Tiketing',
    tagBidang: 'teal',
    logo: 'logo-halo.png',
    sampul: 'sampul/mobile.webp',
    altSampul: 'Halo APU Mobile. Ajukan tiket dari ponsel.',
    deskripsiKartu: 'Ajukan permintaan layanan, pantau tiket, dan balas pesan operator dari ponsel.',
    gambar: 'halo-mobile.jpg',
    keteranganGambar: 'Gambaran layanan dan layar masuk Halo APU Mobile.',
    pratinjau: [
      {
        layar: 'Buat tiket',
        file: 'mobile-tiket.png',
        topik: 'ajukan-tiket',
        isi: 'Pilih kanal dan jenis layanan sebelum mengisi rincian permintaan. Daftar layanan pada cuplikan ini menggunakan data contoh.',
      },
      {
        layar: 'Masuk',
        file: 'mobile-masuk.png',
        topik: 'akses',
        isi: 'Pemohon dan petugas masuk melalui layar yang sama. Pilihan di bawah kolom kata sandi menentukan dasbor yang akan dibuka.',
      },
    ],
    ringkasan: 'Ajukan permintaan dari ponsel, ikuti balasan operator, dan periksa hasil pekerjaan dalam satu tiket.',
    akses: 'Gunakan akun Halo APU. Pilih Login sebagai User untuk mengajukan permintaan, atau Login sebagai Admin jika Anda bertugas menangani tiket.',
    topik: [
      {
        id: 'ajukan-tiket',
        judul: 'Mengajukan tiket dari ponsel',
        langkah: [
          ['Pilih layanan', 'Setelah masuk sebagai pengguna, ketuk tombol tambah di navigasi bawah. Pilih Kanal Layanan dan Jenis Layanan yang sesuai dengan permintaan Anda.'],
          ['Isi formulir', 'Jelaskan kebutuhan Anda pada kolom yang ditampilkan. Misalnya, sertakan lokasi perangkat saat mengajukan perbaikan. Isian wajib mengikuti jenis layanan.'],
          ['Tambahkan lampiran', 'Sertakan foto atau berkas jika diminta. Ketuk Langkah Selanjutnya untuk memeriksa kembali rincian permintaan.'],
          ['Kirim dan periksa status', 'Ketuk Kirim Tiket. Buka menu Tiket untuk melihat pengajuan. Jika muncul pesan Tiket Tersimpan di Antrian, sambungkan kembali ponsel ke internet dan cek daftar sebelum mengirim ulang.'],
        ],
      },
      {
        id: 'pantau-tiket',
        judul: 'Memantau progres dan membalas operator',
        langkah: [
          ['Buka Tiket Saya', 'Ketuk Tiket di navigasi bawah, lalu pilih pengajuan yang ingin diperiksa. Gunakan nomor tiket untuk membedakan permintaan serupa.'],
          ['Baca pembaruan', 'Lihat linimasa status dan pesan terbaru pada detail tiket. Notifikasi aplikasi juga mengarahkan Anda ke pembaruan terkait.'],
          ['Balas di tiket yang sama', 'Kirim keterangan atau lampiran yang diminta operator melalui percakapan tiket agar riwayat penanganannya tetap lengkap.'],
        ],
      },
      {
        id: 'nilai-layanan',
        judul: 'Memeriksa hasil dan memberi penilaian',
        langkah: [
          ['Cek hasil pekerjaan', 'Buka tiket yang telah diselesaikan, lalu periksa catatan dan lampiran operator.'],
          ['Konfirmasi atau ajukan revisi', 'Untuk layanan yang menyediakan revisi, terima hasil jika sesuai atau tuliskan bagian yang masih perlu dikerjakan.'],
          ['Nilai layanan', 'Saat permintaan penilaian muncul, pilih satu hingga lima bintang dan isi ulasan sesuai pengalaman Anda.'],
        ],
      },
    ],
    catatan: [
      ['Aplikasi', 'Antarmuka Flutter menggunakan API Halo APU untuk mengakses tiket, lampiran, percakapan, dan penilaian.'],
      ['Pemberitahuan', 'Firebase Cloud Messaging mengirim pembaruan ke perangkat. Izin notifikasi ponsel menentukan apakah pemberitahuan dapat ditampilkan.'],
      ['Bantuan akun', 'Dari layar masuk, pilih Hubungi Admin untuk mengakses kontak tim Sarpras & IT.'],
    ],
  },
  {
    id: 'halo-apu-web',
    nama: 'Sistem Tiketing Halo APU',
    platform: 'Web',
    bidang: 'Tiketing',
    tagBidang: 'teal',
    logo: 'logo-halo.png',
    sampul: 'sampul/web.webp',
    altSampul: 'Halo APU Web. Kelola antrean layanan.',
    deskripsiKartu: 'Ajukan tiket ke sekretariat dan ikuti penanganannya dari dasbor layanan web.',
    gambar: 'halo-web.jpg',
    keteranganGambar: 'Contoh dasbor admin dengan antrean tiket, ringkasan status, dan pemantauan SLA.',
    pratinjau: [
      {
        layar: 'Buat tiket',
        file: 'web-tiket.png',
        topik: 'buat-tiket',
        isi: 'Pemohon memilih kanal dan jenis layanan. Penanda di atas formulir memperlihatkan tahapan hingga tiket siap dikirim.',
      },
      {
        layar: 'Laporan tiket',
        file: 'web-laporan.png',
        topik: 'dokumentasi',
        isi: 'Petugas dapat memeriksa jumlah tiket per status, tren bulanan, dan pencapaian target waktu layanan.',
      },
    ],
    ringkasan: 'Portal pengajuan layanan sekretariat. Pemohon dapat mengikuti satu permintaan dari pengisian formulir sampai pemeriksaan hasil, sementara operator bekerja dari antrean tiket.',
    akses: 'Masuk melalui portal pengguna untuk membuat tiket. Admin dan operator menggunakan portal admin, dengan akses sesuai peran dan penugasan.',
    topik: [
      {
        id: 'buat-tiket',
        judul: 'Membuat tiket layanan',
        langkah: [
          ['Buka Buat Tiket Baru', 'Pada tahap Pilih Layanan, pilih kanal dan jenis layanan. Pilihan ini menentukan formulir yang muncul berikutnya.'],
          ['Lengkapi Isi Form dan Lampiran', 'Isi kolom bertanda wajib dan tambahkan dokumen pendukung. Untuk peminjaman, periksa jadwal ruang atau kendaraan agar waktu yang dipilih tersedia.'],
          ['Tinjau dan kirim', 'Periksa ringkasan pada Tinjau & Kirim. Klik Kirim Tiket, lalu buka riwayat tiket untuk melihat nomor dan status pengajuan.'],
        ],
      },
      {
        id: 'tangani-tiket',
        judul: 'Menangani tiket sebagai admin atau operator',
        langkah: [
          ['Pilih tiket masuk', 'Buka daftar Tiketing dari portal admin. Periksa layanan, isi formulir, dan lampiran sebelum memulai penanganan.'],
          ['Tetapkan penanganan', 'Admin yang berwenang dapat menugaskan operator dan menetapkan prioritas. Operator memperbarui status sesuai tahap pekerjaan.'],
          ['Catat tindak lanjut', 'Kirim balasan pada detail tiket jika membutuhkan informasi dari pemohon. Setelah pekerjaan selesai, catat hasilnya dan perbarui status tiket.'],
        ],
      },
      {
        id: 'periksa-hasil',
        judul: 'Menerima hasil atau meminta revisi',
        langkah: [
          ['Buka detail dari riwayat', 'Pilih tiket yang telah diselesaikan. Baca balasan terakhir dan periksa lampiran hasil kerja.'],
          ['Tanggapi hasil pekerjaan', 'Pada layanan yang mengaktifkan revisi, klik Terima Hasil Akhir jika pekerjaan sesuai. Jika perlu penyesuaian dan kuota masih tersedia, pilih Minta Revisi.'],
          ['Jelaskan revisi', 'Isi Catatan Revisi dengan perubahan yang diperlukan. Tambahkan lampiran bila membantu, lalu kirim permintaan agar operator bisa menindaklanjutinya.'],
        ],
      },
    ],
    catatan: [
      ['Aplikasi', 'Laravel menangani tiket dan hak akses. Portal pengguna dan admin menggunakan React dan Inertia.js.'],
      ['Formulir layanan', 'Admin mengatur kolom wajib dan lampiran per jenis layanan melalui Form Builder. Dua layanan dapat memiliki formulir yang berbeda.'],
      ['Pemantauan layanan', 'Dasbor admin merangkum status tiket, target waktu respons dan penyelesaian (SLA), serta penilaian kepuasan pengguna.'],
    ],
  },
  {
    id: 'satu-hati',
    nama: 'Satu Hati untuk Palestina',
    platform: 'Web',
    bidang: 'Penghimpunan donasi',
    tagBidang: 'gold',
    logo: 'logo-satu-hati.png',
    sampul: 'sampul/donasi.webp',
    altSampul: 'Satu Hati untuk Palestina. Pantau donasi acara.',
    deskripsiKartu: 'Pencatatan donasi dan tampilan perolehan dana untuk konser amal Zecrus 11th.',
    gambar: 'satu-hati.jpg',
    keteranganGambar: 'Contoh tampilan kiosk pada acara Zecrus 11th. Nominal pada gambar merupakan cuplikan acara.',
    pratinjau: [
      {
        layar: 'Layar acara',
        file: 'donasi-kiosk.jpg',
        topik: 'layar-acara',
        isi: 'Kiosk menampilkan perolehan dana dan daftar donatur selama acara. Nominal dan area QRIS di sini menggunakan data contoh.',
      },
      {
        layar: 'Input donasi',
        file: 'donasi-input.jpg',
        topik: 'catat-donasi',
        isi: 'Amil membuka formulir ini untuk mencatat donasi tunai atau komitmen. Nama dan nominal pada cuplikan adalah contoh.',
      },
    ],
    ringkasan: 'Layar acara menampilkan perkembangan donasi konser amal Zecrus 11th. Di panel terpisah, amil mencatat penerimaan, memeriksa transaksi, dan menyiapkan rekap.',
    akses: 'Kiosk dapat dilihat pengunjung acara. Untuk mencatat, memverifikasi, atau mengekspor donasi, masuk ke Panel Amil dengan akun petugas.',
    topik: [
      {
        id: 'layar-acara',
        judul: 'Membaca layar donasi acara',
        langkah: [
          ['Lihat perkembangan donasi', 'Pada kiosk, periksa jumlah yang sudah tercatat dan daftar donatur. Tampilan memperbarui informasi ketika data donasi berubah.'],
          ['Kenali kanal pembayaran', 'QRIS pada layar acara digunakan untuk donasi digital. Amil mencocokkan penerimaan QRIS dengan mutasi merchant sebelum transaksi masuk dalam rekap.'],
        ],
      },
      {
        id: 'catat-donasi',
        judul: 'Mencatat donasi tunai dan komitmen',
        langkah: [
          ['Buka Panel Amil', 'Gunakan pencarian untuk memeriksa apakah penerimaan sudah tercatat. Pilih Input Cash / Komitmen untuk menambah transaksi.'],
          ['Isi transaksi', 'Masukkan nama donatur, nominal, tanggal, dan metode. Gunakan tunai untuk uang yang sudah diterima dan komitmen untuk janji donasi. Periksa data sebelum menyimpan.'],
          ['Perbarui komitmen', 'Setelah dana diterima, cari entri yang sama pada daftar Komitmen / Book dan pilih Bayar. Periksa kembali statusnya pada panel.'],
        ],
      },
      {
        id: 'impor-rekap',
        judul: 'Memeriksa impor QRIS dan membuat rekap',
        langkah: [
          ['Pilih dokumen mutasi', 'Di panel amil, buka impor QRIS dan pilih PDF mutasi merchant yang didukung. Untuk data tabular, gunakan menu impor Excel.'],
          ['Periksa pratinjau', 'Cocokkan nominal, tanggal, dan referensi transaksi. Perhatikan penanda duplikat sebelum mengonfirmasi baris yang akan diimpor.'],
          ['Verifikasi dan rekap', 'Tinjau transaksi yang masih menunggu verifikasi. Setelah data sesuai, gunakan rekap PDF untuk laporan cetak atau ekspor Excel untuk rincian transaksi.'],
        ],
      },
    ],
    catatan: [
      ['Antarmuka', 'Halaman utama berfungsi sebagai kiosk publik. Panel Amil mengelola transaksi, verifikasi, dan materi yang tampil selama acara.'],
      ['Pembaruan layar', 'Kiosk menerima pembaruan melalui WebSocket, dengan pemeriksaan berkala sebagai cadangan.'],
      ['Data', 'Komitmen yang belum dibayar dicatat terpisah dari dana yang sudah diterima.'],
    ],
    sumber: 'https://github.com/sarpraslazalazhar-pixel/Satu-Hati',
  },
  {
    id: 'amana',
    nama: 'AMANA',
    platform: 'Web',
    bidang: 'Manajemen aset',
    tagBidang: 'lavender',
    logo: 'logo-amana.png',
    sampul: 'sampul/amana.webp',
    altSampul: 'AMANA. Kenali aset dari label QR.',
    deskripsiKartu: 'Inventaris aset tetap dan aset kelolaan, dari pencatatan barang hingga label QR.',
    pratinjau: [
      {
        layar: 'Cetak label QR',
        file: 'amana-label.png',
        topik: 'label-qr',
        isi: 'Pengelola memilih ukuran kertas dan susunan stiker sebelum mencetak label untuk barang inventaris.',
      },
      {
        layar: 'Kalender aset',
        file: 'amana-kalender.png',
        topik: 'perawatan',
        isi: 'Kalender mempertemukan jadwal servis, jurnal, biaya, dan riwayat perpindahan aset pada tanggal yang sama.',
      },
    ],
    ringkasan: 'Inventaris untuk mencatat identitas barang, lokasi, dan penanggung jawab. Setiap aset memiliki riwayat, agenda perawatan, serta label QR untuk pengecekan di lapangan.',
    akses: 'Gunakan akun dengan izin pengelolaan untuk menambah aset dan mencetak label. Pengunjung yang memindai label melihat informasi yang diizinkan oleh pengelola.',
    topik: [
      {
        id: 'tambah-aset',
        judul: 'Mendaftarkan aset baru',
        langkah: [
          ['Buka Daftar Aset', 'Pilih Tambah Aset Baru. Siapkan identitas barang, divisi, lokasi, penanggung jawab, dan data perolehannya.'],
          ['Lengkapi identitas dan nilai', 'Pilih kategori barang, cara perolehan, serta kondisi barang. Lengkapi data pembelian dan unggah foto barang bila tersedia.'],
          ['Terbitkan kode', 'Periksa pratinjau kode dan data aset. Klik Simpan & Terbitkan Kode Aset. Buka kembali data barang dari daftar untuk memeriksa hasil pencatatan.'],
        ],
      },
      {
        id: 'label-qr',
        judul: 'Mencetak dan memindai label QR',
        langkah: [
          ['Pilih aset', 'Buka Cetak Label QR. Cari barang dan centang aset yang akan diberi label. Cocokkan kodenya jika ada beberapa barang bernama sama.'],
          ['Sesuaikan kertas', 'Pilih ukuran kertas dan susunan stiker. Periksa pratinjau, lalu pilih Unduh PDF atau Cetak Langsung.'],
          ['Uji label pada barang', 'Tempelkan label pada aset yang sesuai. Pindai melalui kamera ponsel dan cocokkan identitas pada halaman publik dengan barang fisiknya.'],
        ],
      },
      {
        id: 'perawatan',
        judul: 'Melacak perpindahan dan perawatan aset',
        langkah: [
          ['Buka detail barang', 'Cari aset berdasarkan kode pada label. Lihat Riwayat untuk mengetahui perpindahan lokasi dan pergantian penanggung jawab.'],
          ['Periksa agenda', 'Buka tab Agenda untuk melihat atau menjadwalkan servis. Saat pekerjaan selesai, lengkapi catatan penyelesaian dan bukti yang diminta.'],
          ['Telusuri kegiatan', 'Buka Keuangan untuk meninjau biaya dan Jurnal untuk melihat kejadian yang berkaitan dengan kondisi barang.'],
        ],
      },
    ],
    catatan: [
      ['Aplikasi', 'Laravel dan Blade menyajikan halaman pengelolaan aset. Alpine.js menangani interaksi seperti pemilihan aset dan pratinjau formulir.'],
      ['Identitas barang', 'Kode aset menghubungkan data inventaris, label fisik, dan halaman pemindaian. Konfigurasi QR mengatur informasi yang ditampilkan ke publik.'],
      ['Dokumen', 'Pengelola dapat mencetak kartu aset dan label PDF, serta menggunakan impor atau ekspor untuk mengolah data dalam jumlah besar.'],
    ],
  },
];

export const layanan = [
  {
    icon: 'layers',
    tone: 'indigo',
    judul: 'Pengembangan Aplikasi',
    isi: 'Aplikasi web dan mobile untuk kebutuhan amil dan tim operasional.',
  },
  {
    icon: 'file',
    tone: 'mint',
    judul: 'Dokumentasi & SOP',
    isi: 'Panduan langkah demi langkah untuk menggunakan setiap aplikasi.',
  },
  {
    icon: 'headset',
    tone: 'blue',
    judul: 'Pemeliharaan & Dukungan',
    isi: 'Penanganan kendala teknis dan perawatan aplikasi yang digunakan lembaga.',
  },
];

export const teknologi = [
  { nama: 'Laravel', ikon: 'assets/tech/laravel.svg' },
  { nama: 'Flutter', ikon: 'assets/tech/flutter.svg' },
  { nama: 'React', ikon: 'assets/tech/react.svg' },
  { nama: 'MySQL', ikon: 'assets/tech/mysql.svg' },
  { nama: 'PHP', ikon: 'assets/tech/php.svg' },
  { nama: 'Alpine.js', ikon: 'assets/tech/alpinejs.svg' },
];
