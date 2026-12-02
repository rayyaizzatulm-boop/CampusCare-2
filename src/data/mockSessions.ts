import { MahasiswaProfile, SesiKonseling } from '../types/counseling';

export const CURRENT_STUDENT: MahasiswaProfile = {
  id: 'mhs-001',
  nama: 'Nadia Putri Kartika',
  nim: '1301223045',
  fakultas: 'Fakultas Informatika',
  email: 'nadia.putri@student.campus.ac.id',
  isLoggedIn: true,
};

export const INITIAL_SESSIONS: SesiKonseling[] = [
  {
    id: 'sesi-001',
    mahasiswaId: 'mhs-001',
    konselorNama: 'dr. Ratna Wijaya, M.Psi., Psikolog',
    konselorInisial: 'RW',
    spesialisasi: 'Psikologi Klinis & Manajemen Stres Akademik',
    tanggalLabel: 'Kamis, 26 November 2026',
    waktuLabel: '10:00 – 10:50 WIB',
    tanggalIso: '2026-11-26',
    metodeLayanan: 'Konseling Tatap Muka · Ruang C204',
    status: 'SELESAI',
    anonim: false,
    catatanKonsul:
      'Mahasiswa mampu mengidentifikasi pemicu stres menjelang pekan ujian akhir. Disarankan menerapkan teknik penjadwalan bertahap dan latihan pernapasan 4-7-8 sebelum tidur.',
  },
  {
    id: 'sesi-002',
    mahasiswaId: 'mhs-001',
    konselorNama: 'Budi Santoso, M.Psi., Psikolog',
    konselorInisial: 'BS',
    spesialisasi: 'Konseling Kecemasan & Adaptasi Kampus',
    tanggalLabel: 'Kamis, 19 November 2026',
    waktuLabel: '14:00 – 14:50 WIB',
    tanggalIso: '2026-11-19',
    metodeLayanan: 'Konseling Teks / Chat CampusCare',
    status: 'SELESAI',
    anonim: true,
    alias: 'Anonim-7Q2',
    catatanKonsul:
      'Sesi berjalan kondusif dengan mode anonim aktif. Fokus pada regulasi kecemasan sosial saat presentasi kelompok dan pembuatan target harian yang realistis.',
  },
  {
    id: 'sesi-003',
    mahasiswaId: 'mhs-001',
    konselorNama: 'Sari Kusuma, M.Psi., Psikolog',
    konselorInisial: 'SK',
    spesialisasi: 'Kesehatan Mental & Relasi Interpersonal',
    tanggalLabel: 'Selasa, 10 November 2026',
    waktuLabel: '09:00 – 09:50 WIB',
    tanggalIso: '2026-11-10',
    metodeLayanan: 'Konseling Tatap Muka · Ruang C201',
    status: 'SELESAI',
    anonim: false,
    catatanKonsul:
      'Evaluasi komunikasi asertif dalam organisasi kemahasiswaan serta penentuan batasan waktu istirahat.',
    feedback: {
      id: 'fb-003',
      sesiId: 'sesi-003',
      rating: 5,
      komentar:
        'Bu Sari sangat mendengarkan dengan penuh empati dan memberi langkah praktis yang mudah langsung diterapkan di keseharian kuliah.',
      tanggalKirim: '10 November 2026, 11:15 WIB',
    },
  },
  {
    id: 'sesi-004',
    mahasiswaId: 'mhs-001',
    konselorNama: 'dr. Ratna Wijaya, M.Psi., Psikolog',
    konselorInisial: 'RW',
    spesialisasi: 'Psikologi Klinis & Manajemen Stres Akademik',
    tanggalLabel: 'Jumat, 4 Desember 2026',
    waktuLabel: '13:00 – 13:50 WIB',
    tanggalIso: '2026-12-04',
    metodeLayanan: 'Konseling Tatap Muka · Ruang C204',
    status: 'TERJADWAL',
    anonim: false,
  },
];
