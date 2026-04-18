export interface ChecklistItem {
  id: string;
  label: string;
  description?: string;
  optional?: boolean;
}

export interface ChecklistCategory {
  id: string;
  title: string;
  items: ChecklistItem[];
}

export const visaRequirements: ChecklistCategory[] = [
  {
    id: 'personal',
    title: 'Dokumen Pribadi',
    items: [
      {
        id: 'form',
        label: 'Formulir Aplikasi Visa Schengen',
        description: 'Sudah diisi lengkap secara online, dicetak, dan ditandatangani.',
      },
      {
        id: 'passport',
        label: 'Paspor Asli',
        description: 'Umur paspor kurang dari 10 tahun, minimal ada 2 halaman kosong, dan masa berlaku minimal 3 bulan setelah tanggal kepulangan dari wilayah Schengen.',
      },
      {
        id: 'ktp',
        label: 'Fotokopi KTP (Kartu Tanda Penduduk)',
        description: 'Salinan KTP yang masih berlaku.',
      },
      {
        id: 'photo',
        label: 'Pas Foto Terbaru (2 Lembar)',
        description: 'Ukuran 3.5 x 4.5 cm, background putih atau terang, diambil maksimal 6 bulan terakhir, wajah terlihat jelas (Proporsi wajah 70-80%).',
      },
    ],
  },
  {
    id: 'financial_social',
    title: 'Bukti Keuangan & Pekerjaan/Ikatan Sosial',
    items: [
      {
        id: 'bank_statement',
        label: 'Rekening Koran (3 Bulan Terakhir)',
        description: 'Salinan rekening koran bank 3 bulan ke belakang yang menunjukkan saldo cukup untuk membiayai perjalanan beserta cap/legalisir dari pihak bank jika diperlukan.',
      },
      {
        id: 'kk',
        label: 'Salinan KK (Kartu Keluarga)',
        description: 'Sebagai bukti ikatan sosial dan keluarga di Indonesia.',
      },
      {
        id: 'employment',
        label: 'Surat Keterangan Kerja (Bagi Karyawan)',
        description: 'Surat resmi dari perusahaan yang mencantumkan jabatan, lama bekerja, gaji, dan persetujuan cuti untuk tanggal keberangkatan.',
        optional: true,
      },
      {
        id: 'business',
        label: 'Izin Usaha / SIUP / NIB (Bagi Wiraswasta)',
        description: 'Fotokopi bukti kepemilikan usaha atau izin usaha yang sah.',
        optional: true,
      },
      {
        id: 'student',
        label: 'Surat Keterangan Sekolah/Kampus (Bagi Pelajar)',
        description: 'Bagi pelajar/mahasiswa, surat keterangan aktif dari institusi pendidikan.',
        optional: true,
      },
    ],
  },
  {
    id: 'travel',
    title: 'Dokumen Perjalanan & Akomodasi',
    items: [
      {
        id: 'flight',
        label: 'Reservasi Tiket Pesawat (PP)',
        description: 'Bukti pemesanan (booking) tiket pesawat pulang-pergi. Disarankan JANGAN membeli tiket secara lunas sebelum visa disetujui.',
      },
      {
        id: 'accommodation',
        label: 'Bukti Reservasi Akomodasi (Hotel/Hostel)',
        description: 'Bukti pemesanan tempat menginap selama di Belgia atau negara Schengen lainnya. Harus mencakup seluruh durasi menginap.',
      },
      {
        id: 'itinerary',
        label: 'Rencana Perjalanan (Itinerary)',
        description: 'Jadwal harian detail selama berada di area Schengen beserta tanggal dan lokasi. Terutama sangat dibutuhkan bila mengunjungi lebih dari 1 negara.',
      },
    ],
  },
  {
    id: 'insurance',
    title: 'Asuransi Perjalanan',
    items: [
      {
        id: 'travel_insurance',
        label: 'Asuransi Perjalanan Medis (Travel/Medical Insurance)',
        description: 'Mencakup seluruh negara Schengen, menanggung minimal €30,000 untuk biaya medis, evakuasi, dan repatriasi (Termasuk jika terjadi kematian atau kondisi darurat).',
      },
    ],
  },
  {
    id: 'business_visit',
    title: 'Tambahan untuk Kunjungan Bisnis / Dinas',
    items: [
      {
        id: 'invitation',
        label: 'Surat Undangan dari Perusahaan di Belgia',
        description: 'Surat dari perusahaan tujuan yang menjelaskan: Siapa Anda, tujuan & durasi kunjungan, siapa yang menanggung biaya persinggahan, aktivitas selama di sana.',
        optional: true,
      },
      {
        id: 'event_ticket',
        label: 'Tiket Event / Pameran (Jika Ada)',
        description: 'Jika tujuan adalah menghadiri pameran, melampirkan tiket registrasi acara terlampir.',
        optional: true,
      },
    ],
  },
  {
    id: 'minors',
    title: 'Tambahan untuk Anak di Bawah Umur (Jika Ada)',
    items: [
      {
        id: 'birth_certificate',
        label: 'Akta Kelahiran',
        description: 'Salinan akta kelahiran anak.',
        optional: true,
      },
      {
        id: 'parental_consent',
        label: 'Surat Izin Orang Tua',
        description: 'Jika bepergian sendiri atau hanya dengan 1 orang tua, diwajibkan menyertakan surat persetujuan dari orang tua / wali.',
        optional: true,
      },
    ],
  },
];
