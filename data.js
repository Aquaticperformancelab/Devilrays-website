/* =========================================================
   DATA KLUB DEVILRAYS AQUATICS
   ---------------------------------------------------------
   File ini berisi semua data yang sering diperbarui:
   kontak, asisten pelatih, pengumuman, dan agenda kalender.

   ATURAN SAAT MENGEDIT
   - Teks selalu diapit tanda kutip ganda: "seperti ini"
   - Setiap blok { ... } di dalam daftar [ ... ] diakhiri koma
   - Tanggal ditulis TAHUN-BULAN-TANGGAL, mis. "2027-01-17"
   - Jangan memakai tanda kutip ganda di dalam teks

   CEK SETELAH EDIT
   Buka website dengan tambahan #cek-data di akhir alamat,
   mis. https://devilraysaquatics.github.io/#cek-data
   Panel pemeriksa akan menunjukkan kalau ada yang salah.
   ========================================================= */

const CONFIG = {
  // Nomor WhatsApp klub, format internasional tanpa + (mis. "6281234567890").
  // Jika dikosongkan, pendaftar memilih sendiri kontak tujuan di WhatsApp.
  whatsapp: "628112931103",
  instagram: "devilraysaquatics",          // mis. "devilrays.aquatics"
  email: "devilraysaquatics@gmail.com",              // mis. "halo@devilrays.id"
  // Link Google Business Profile Devilrays (isi setelah profil terverifikasi).
  // Selama kosong, tombol peta membuka titik lokasi kolam di Google Maps.
  googleBusinessUrl: ""
};

// Asisten pelatih. Tambahkan satu blok { } per asisten; bagian "Coaching Team"
// otomatis muncul di website begitu daftar ini berisi minimal satu nama.
// photo boleh dikosongkan ("") — website akan menampilkan inisial.
const ASSISTANT_COACHES = [
  // {
  //   name: "Nama Asisten",
  //   role: "Assistant Coach",
  //   photo: "img/coach-nama.webp",
  //   bio: "Satu sampai dua kalimat tentang pengalaman dan perannya di Devilrays."
  // },
];



// Pengumuman (terbaru di atas). pinned:true = disorot.
const ANNOUNCEMENTS = [
  {date:"2026-12-17", cat:"meet", pinned:true, title:"Kalender Kompetisi 2027",
   body:"Event wajib dari Pengprov untuk seluruh grup: Kejurprov Jateng (9–10 April) dan Grand KRAPPROV (pekan ke-3 November, tentatif). Target peak seluruh grup: JOSC (10–11 Juli). Target grup Competitive Development: KRAP Taruna Nasional (pekan ke-3 Oktober, tentatif). Opsional: Kejurnas dan Semarang Open. Detail tiap event ada di kalender."},
  {date:"2026-12-17", cat:"club", pinned:true, title:"Penerimaan Atlet Batch 1 Dibuka 4 Januari 2027",
   body:"Mulai 4 Januari 2027, Devilrays Aquatics membuka penerimaan atlet batch 1 untuk Season 2026–2027, untuk program Competitive Development dan Performance Squad. Isi Initial Inquiry di website, lalu tim kami akan menghubungi lewat WhatsApp untuk konsultasi dan jadwal Trial Session."},
  {date:"2026-12-17", cat:"club", title:"Season 2026–2027 Dimulai 4 Januari 2027",
   body:"Musim latihan perdana berjalan 4 Januari hingga November 2027, dengan periodisasi yang memperhitungkan kalender sekolah dan masa ujian atlet."},
  {date:"2026-11-11", cat:"adjust", title:"Jadwal Latihan Saat Ramadan",
   body:"Ramadan 1448 H diperkirakan mulai 7 Februari 2027. Jam dan beban latihan selama Ramadan akan disesuaikan dan diumumkan menjelang bulan puasa."},
];

// Agenda kalender. end (opsional) untuk rentang beberapa hari.
// Kategori: club (agenda klub), meet (kejuaraan), adjust (penyesuaian jadwal), holiday (libur nasional)
const EVENTS = [
  // --- Agenda klub & libur ---
  {date:"2027-01-04", cat:"club", title:"Awal Season 2026–2027", note:"Mulai fase persiapan umum"},
  {date:"2027-01-04", cat:"club", title:"Penerimaan atlet batch 1 dibuka", note:"Competitive Development & Performance Squad"},
  {date:"2026-12-26", end:"2027-01-03", cat:"adjust", title:"Libur latihan akhir tahun", note:"Tidak ada sesi di kolam; atlet menjalankan program mandiri gym & swim"},
  {date:"2026-12-25", cat:"holiday", title:"Hari Raya Natal", note:"Libur nasional"},
  {date:"2027-01-01", cat:"holiday", title:"Tahun Baru 2027", note:"Libur nasional"},
  {date:"2027-02-07", end:"2027-03-08", cat:"adjust", title:"Ramadan 1448 H (perkiraan)", note:"Jadwal & beban latihan disesuaikan"},
  {date:"2027-03-08", cat:"holiday", title:"Hari Suci Nyepi", note:"Libur nasional"},
  {date:"2027-03-10", end:"2027-03-11", cat:"holiday", title:"Idulfitri 1448 H (perkiraan)", note:"Libur nasional; cuti bersama 9, 12, 15 Maret"},
  {date:"2027-03-08", end:"2027-03-14", cat:"adjust", title:"Libur Lebaran klub", note:"Tidak ada sesi latihan klub selama libur Lebaran"},
  {date:"2027-11-30", cat:"club", title:"Akhir Season 2026–2027", note:"Evaluasi & goal-setting musim berikutnya"},

  // --- Kalender kompetisi 2027 ---
  {date:"2027-04-09", end:"2027-04-10", cat:"meet", title:"Kejurprov Jateng · WAJIB",
   note:"Event wajib dari Pengprov. Seluruh grup wajib berpartisipasi."},
  {date:"2027-04-26", end:"2027-05-08", cat:"meet", title:"Kejurnas · OPSIONAL (tanggal tentatif)",
   note:"Opsional, klub mendorong atlet yang lolos limit untuk berpartisipasi."},
  {date:"2027-07-10", end:"2027-07-11", cat:"meet", title:"JOSC · PEAK EVENT",
   note:"Target peak event untuk seluruh grup."},
  {date:"2027-10-16", end:"2027-10-17", cat:"meet", title:"KRAP Taruna Nasional (tanggal tentatif)",
   note:"Event target grup Competitive Development. Dijadwalkan pekan ke-3 Oktober; tanggal pasti menunggu pengumuman resmi."},
  {date:"2027-10-24", end:"2027-10-26", cat:"meet", title:"Semarang Open · OPSIONAL",
   note:"Event nasional. Opsional, klub mendorong atlet untuk ikut berpartisipasi untuk mencari database nasional."},
  {date:"2027-11-20", end:"2027-11-21", cat:"meet", title:"Grand KRAPPROV · WAJIB (tanggal tentatif)",
   note:"Event wajib dari Pengprov. Seluruh grup wajib berpartisipasi. Dijadwalkan pekan ke-3 November; tanggal pasti menunggu pengumuman resmi."},
];

// Rentang bulan yang bisa dibuka di kalender (TAHUN-BULAN)
const SEASON = {start:"2026-12", end:"2027-11"};
