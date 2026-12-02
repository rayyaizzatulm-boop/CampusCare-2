import { ArrowLeft, Calendar, CheckCircle2 } from 'lucide-react';
import { SesiKonseling } from '../types/counseling';
import { StarRatingDisplay } from '../components/StarRating';

interface FeedbackSuccessPageProps {
  session: SesiKonseling;
  onReturnToHistory: () => void;
}

export function FeedbackSuccessPage({
  session,
  onReturnToHistory,
}: FeedbackSuccessPageProps) {
  const feedback = session.feedback;

  return (
    <section
      aria-labelledby="page-title-success"
      className="mx-auto max-w-2xl rounded-2xl border border-[#E1E7E0] bg-white p-6 sm:p-10 text-center space-y-6"
    >
      {/* Calm Sage Check-Circle Illustration */}
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF1ED] text-[#2D5A47]">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2D5A47] text-white">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
      </div>

      {/* Heading & Supporting Copy */}
      <div className="space-y-2.5">
        <h1
          id="page-title-success"
          className="font-display text-2xl font-bold tracking-tight text-[#1A2620] sm:text-3xl"
        >
          Terima Kasih!
        </h1>
        <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#52635B] sm:text-base">
          Feedback kamu berhasil dikirim. Terima kasih telah membantu kami meningkatkan kualitas
          layanan konseling CampusCare.
        </p>
      </div>

      {/* Submitted Feedback & Associated Session Summary */}
      <div className="rounded-2xl border border-[#E7ECE6] bg-[#FAFBF9] p-5 text-left space-y-4">
        <div className="flex flex-col gap-1 border-b border-[#E7ECE6] pb-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#6A7D74]">Sesi Konseling Terkait</p>
            <p className="font-display text-sm font-bold text-[#1A2620] sm:text-base">
              {session.konselorNama}
            </p>
            <p className="text-xs text-[#52635B]">{session.spesialisasi}</p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs text-[#52635B] tabular-nums sm:text-right">
            <Calendar className="h-3.5 w-3.5 text-[#5E8371]" aria-hidden="true" />
            <span>{session.tanggalLabel}</span>
          </div>
        </div>

        {feedback && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#6A7D74]">Rating yang Dikirim</span>
              <div className="flex items-center gap-2">
                <StarRatingDisplay rating={feedback.rating} size="md" />
                <span className="text-sm font-bold text-[#1A2620] tabular-nums">
                  {feedback.rating} / 5
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-medium text-[#6A7D74]">Komentar</p>
              <div className="rounded-xl border border-[#E7ECE6] bg-white px-4 py-3 text-sm text-[#1A2620] leading-relaxed">
                {feedback.komentar ? (
                  <span>“{feedback.komentar}”</span>
                ) : (
                  <span className="italic text-[#6A7D74]">Tidak ada komentar tambahan.</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Primary Action */}
      <div className="pt-1">
        <button
          type="button"
          onClick={onReturnToHistory}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2D5A47] px-6 py-3 text-sm font-semibold text-white hover:bg-[#234738] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A47]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Riwayat Sesi</span>
        </button>
      </div>
    </section>
  );
}
