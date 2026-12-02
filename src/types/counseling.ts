export type StatusSesi = 'TERJADWAL' | 'SELESAI';

export type PageId = 'P001' | 'P002' | 'P003';

export type NavMenuKey =
  | 'Beranda'
  | 'Skrining'
  | 'Konselor'
  | 'Chat'
  | 'Riwayat'
  | 'Artikel'
  | 'Akun';

export interface MahasiswaProfile {
  id: string;
  nama: string;
  nim: string;
  fakultas: string;
  email: string;
  isLoggedIn: boolean;
}

export interface FeedbackData {
  id: string;
  sesiId: string;
  rating: 1 | 2 | 3 | 4 | 5;
  komentar?: string;
  tanggalKirim: string;
}

export interface SesiKonseling {
  id: string;
  mahasiswaId: string;
  konselorNama: string;
  konselorInisial: string;
  spesialisasi: string;
  tanggalLabel: string;
  waktuLabel: string;
  tanggalIso: string;
  metodeLayanan: string;
  status: StatusSesi;
  anonim: boolean;
  alias?: string;
  catatanKonsul?: string;
  feedback?: FeedbackData;
}
