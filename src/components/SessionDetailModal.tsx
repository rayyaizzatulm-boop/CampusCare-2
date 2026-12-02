import { useEffect } from 'react';
import { Calendar, CheckCircle2, Clock, FileText, Lock, MessageSquare, ShieldCheck, X } from 'lucide-react';
import { SesiKonseling } from '../types/counseling';
import { StarRatingDisplay } from './StarRating';

interface SessionDetailModalProps {
  session: SesiKonseling | null;
  onClose: () => void;
  onGiveFeedback: (sessionId: string) => void;
}

export function SessionDetailModal({
  session,
  onClose,
  onGiveFeedback,
}: SessionDetailModalProps) {
  useEffect(() => {
    if (!session) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [session, onClose]);

  if (!session) return null;

  const isCompleted = session.status === 'SELESAI';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="session-detail-title"
    >
      <div
        className="fixed inset-0 bg-[#1A2620]/35 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl rounded-2xl border border-[#E1E7E0] bg-white shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E7ECE6] px-6 py-5">
          <div>
            <p className="text-xs font-medium text-[#52635B]">Detail Sesi Konseling</p>
            <h2
              id="session-detail-title"
              className="mt-1 font-display text-xl font-bold text-[#1A2620]"
            >
              {session.konselorNama}
            </h2>
            <p className="mt-0.5 text-sm text-[#52635B]">{session.spesialisasi}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail sesi"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#52635B] hover:bg-[#F0F4F1] hover:text-[#1A2620] transition-colors focus-visible:outline-2 focus-visible:outline-[#2D5A47]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[75vh] overflow-y-auto px-6 py-5 space-y-5">
          {/* Metadata Grid */}
          <div className="grid grid-cols-1 gap-3 rounded-xl bg-[#F8FAF7] p-4 border border-[#E7ECE6] sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5A47]" />
              <div>
                <p className="text-xs text-[#6A7D74]">Tanggal Konseling</p>
                <p className="text-sm font-medium text-[#1A2620] tabular-nums">
                  {session.tanggalLabel}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5A47]" />
              <div>
                <p className="text-xs text-[#6A7D74]">Waktu Sesi</p>
                <p className="text-sm font-medium text-[#1A2620] tabular-nums">
                  {session.waktuLabel}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5A47]" />
              <div>
                <p className="text-xs text-[#6A7D74]">Layanan & Status</p>
                <p className="text-sm font-medium text-[#1A2620]">
                  {session.status} · {session.metodeLayanan}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5A47]" />
              <div>
                <p className="text-xs text-[#6A7D74]">Privasi Sesi</p>
                <p className="text-sm font-medium text-[#1A2620]">
                  {session.anonim ? `Mode Anonim (${session.alias})` : 'Identitas Standar'}
                </p>
              </div>
            </div>
          </div>

          {/* Counselor Notes (only for SELESAI) */}
          {isCompleted && session.catatanKonsul && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#1A2620]">Catatan Konsultasi</h3>
              <p className="rounded-xl border border-[#E7ECE6] bg-white p-4 text-sm leading-relaxed text-[#42524B]">
                {session.catatanKonsul}
              </p>
            </div>
          )}

          {/* Feedback Section */}
          <div className="space-y-3 border-t border-[#E7ECE6] pt-4">
            <h3 className="text-sm font-semibold text-[#1A2620]">Feedback Layanan Konseling</h3>

            {!isCompleted ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#EFE2C6] bg-[#FCF8EE] p-4 text-sm text-[#7A541A]">
                <Lock className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  Sesi ini masih berstatus <span className="font-semibold">TERJADWAL</span>.
                  Feedback hanya dapat diberikan setelah sesi konseling selesai dilaksanakan.
                </p>
              </div>
            ) : session.feedback ? (
              <div className="rounded-xl border border-[#CFE0D5] bg-[#F2F7F4] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6E4A]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Feedback Terkirim</span>
                  </div>
                  <span className="text-xs text-[#52635B] tabular-nums">
                    Dikirim {session.feedback.tanggalKirim}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <StarRatingDisplay rating={session.feedback.rating} size="md" />
                  <span className="text-sm font-semibold text-[#1A2620] tabular-nums">
                    {session.feedback.rating} / 5
                  </span>
                </div>

                <div className="rounded-lg bg-white/80 px-3.5 py-2.5 border border-[#DCE7E0]">
                  <p className="text-xs font-medium text-[#6A7D74] mb-1">Komentar Mahasiswa</p>
                  {session.feedback.komentar ? (
                    <p className="text-sm text-[#1A2620] leading-relaxed">
                      “{session.feedback.komentar}”
                    </p>
                  ) : (
                    <p className="text-sm italic text-[#6A7D74]">Tidak ada komentar tambahan.</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3 rounded-xl border border-[#E1E7E0] bg-[#FAFBF9] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2.5">
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5A47]" />
                  <p className="text-sm text-[#42524B]">
                    Kamu belum memberikan penilaian untuk sesi konseling ini.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onGiveFeedback(session.id)}
                  className="inline-flex items-center justify-center rounded-xl bg-[#2D5A47] px-4 py-2 text-sm font-semibold text-white hover:bg-[#234738] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A47]"
                >
                  Beri Feedback
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-[#E7ECE6] bg-[#FAFBF9] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#D4DDD7] bg-white px-4 py-2 text-sm font-medium text-[#1A2620] hover:bg-[#F0F4F1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2D5A47]"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
