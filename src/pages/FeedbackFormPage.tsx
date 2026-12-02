import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, Calendar, CheckCircle2, Clock, Lock, Send } from 'lucide-react';
import { SesiKonseling } from '../types/counseling';
import { StarRatingDisplay, StarRatingInput } from '../components/StarRating';

interface FeedbackFormPageProps {
  session: SesiKonseling;
  isLoggedIn: boolean;
  onSubmitFeedback: (sessionId: string, rating: 1 | 2 | 3 | 4 | 5, komentar: string) => void;
  onBack: () => void;
}

export function FeedbackFormPage({
  session,
  isLoggedIn,
  onSubmitFeedback,
  onBack,
}: FeedbackFormPageProps) {
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5 | null>(null);
  const [komentar, setKomentar] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleRatingSelect = (value: 1 | 2 | 3 | 4 | 5) => {
    setRating(value);
    if (validationError) {
      setValidationError(null);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!isLoggedIn) {
      setValidationError('Kamu harus masuk terlebih dahulu untuk mengirim feedback.');
      return;
    }

    if (session.status !== 'SELESAI') {
      setValidationError('Feedback hanya dapat dikirim untuk sesi konseling yang sudah selesai.');
      return;
    }

    if (session.feedback) {
      setValidationError('Feedback untuk sesi ini sudah pernah dikirim.');
      return;
    }

    if (rating === null || rating < 1 || rating > 5 || !Number.isInteger(rating)) {
      setValidationError('Rating wajib diisi');
      return;
    }

    onSubmitFeedback(session.id, rating, komentar.trim());
  };

  // Business Rule 7 & 8: If session already has feedback, display previously submitted feedback instead of form
  if (session.feedback) {
    return (
      <section aria-labelledby="page-title-feedback-readonly" className="space-y-6">
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D5A47] hover:text-[#1F4535] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2D5A47] rounded"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Riwayat Sesi</span>
          </button>
          <h1
            id="page-title-feedback-readonly"
            className="font-display text-2xl font-bold tracking-tight text-[#1A2620] sm:text-3xl"
          >
            Feedback Tersimpan
          </h1>
          <p className="text-sm text-[#52635B] sm:text-base">
            Kamu sudah mengirimkan feedback untuk sesi konseling ini sebelumnya.
          </p>
        </div>

        {/* Session Summary Card */}
        <div className="rounded-2xl border border-[#E1E7E0] bg-white p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF1ED] font-display text-sm font-bold text-[#2D5A47]"
              aria-hidden="true"
            >
              {session.konselorInisial}
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#6A7D74]">Ringkasan Sesi Konseling</p>
              <h2 className="font-display text-lg font-bold text-[#1A2620]">
                {session.konselorNama}
              </h2>
              <p className="text-sm text-[#495B53]">{session.spesialisasi}</p>
              <p className="pt-1 text-xs text-[#52635B] tabular-nums sm:text-sm">
                {session.tanggalLabel} · {session.waktuLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Read-only submitted feedback */}
        <div className="rounded-2xl border border-[#CFE0D5] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7ECE6] pb-4">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6E4A]">
              <CheckCircle2 className="h-5 w-5" />
              <span>Feedback Terkirim</span>
            </div>
            <span className="text-xs text-[#52635B] tabular-nums">
              Dikirim {session.feedback.tanggalKirim}
            </span>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#6A7D74]">Rating Kepuasan</p>
            <div className="flex items-center gap-3">
              <StarRatingDisplay rating={session.feedback.rating} size="md" />
              <span className="text-base font-bold text-[#1A2620] tabular-nums">
                {session.feedback.rating} / 5
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#6A7D74]">Komentar Kamu</p>
            <div className="rounded-xl border border-[#E7ECE6] bg-[#FAFBF9] px-4 py-3 text-sm text-[#1A2620] leading-relaxed">
              {session.feedback.komentar ? (
                <span>“{session.feedback.komentar}”</span>
              ) : (
                <span className="italic text-[#6A7D74]">Tidak ada komentar tambahan.</span>
              )}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center justify-center rounded-xl bg-[#2D5A47] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#234738] transition-colors whitespace-nowrap shrink-0"
            >
              Kembali ke Riwayat Sesi
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Business Rule 2: Cannot submit feedback if session is not SELESAI
  if (session.status !== 'SELESAI') {
    return (
      <section aria-labelledby="page-title-feedback-locked" className="space-y-6">
        <div className="rounded-2xl border border-[#EFE2C6] bg-white p-6 space-y-4">
          <div className="flex items-start gap-3">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#875817]" />
            <div>
              <h1
                id="page-title-feedback-locked"
                className="font-display text-xl font-bold text-[#1A2620]"
              >
                Feedback Belum Tersedia
              </h1>
              <p className="mt-1 text-sm text-[#52635B]">
                Sesi bersama {session.konselorNama} masih berstatus TERJADWAL. Feedback hanya dapat
                diberikan setelah sesi konseling selesai.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center justify-center rounded-xl border border-[#D4DDD7] bg-white px-4 py-2 text-sm font-semibold text-[#1A2620] hover:bg-[#F2F6F3] transition-colors whitespace-nowrap shrink-0"
          >
            Kembali
          </button>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="page-title-feedback" className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1
          id="page-title-feedback"
          className="font-display text-2xl font-bold tracking-tight text-[#1A2620] sm:text-3xl text-balance"
        >
          Berikan Feedback
        </h1>
        <p className="text-sm text-[#52635B] sm:text-base max-w-2xl">
          Bagikan pengalamanmu untuk membantu kami meningkatkan kualitas layanan konseling.
        </p>
      </div>

      {/* Counseling Session Summary Card */}
      <div className="rounded-2xl border border-[#E1E7E0] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF1ED] font-display text-sm font-bold text-[#2D5A47]"
              aria-hidden="true"
            >
              {session.konselorInisial}
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#6A7D74]">Ringkasan Sesi Konseling</p>
              <h2 className="font-display text-base font-bold text-[#1A2620] sm:text-lg">
                {session.konselorNama}
              </h2>
              <p className="text-sm text-[#495B53]">{session.spesialisasi}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#52635B] sm:flex-col sm:items-end sm:text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#1A2620] tabular-nums">
              <Calendar className="h-3.5 w-3.5 text-[#5E8371]" aria-hidden="true" />
              {session.tanggalLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#5E8371]" aria-hidden="true" />
              {session.waktuLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Feedback Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-[#E1E7E0] bg-white p-5 sm:p-7 space-y-6"
      >
        {/* Rating Section */}
        <div className="space-y-3">
          <label className="block font-display text-base font-semibold text-[#1A2620]">
            Seberapa puas kamu dengan layanan konseling ini?{' '}
            <span className="text-[#C94A4A]" aria-hidden="true">
              *
            </span>
          </label>

          <StarRatingInput
            value={rating}
            onChange={handleRatingSelect}
            hasError={Boolean(validationError)}
          />

          {validationError && (
            <div
              role="alert"
              className="inline-flex items-center gap-2 rounded-xl border border-[#F0C8C8] bg-[#FDF5F5] px-3.5 py-2 text-sm font-medium text-[#B33939]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}
        </div>

        <hr className="border-[#E7ECE6]" />

        {/* Optional Comment Textarea */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-4">
            <label
              htmlFor="feedback-komentar"
              className="block font-display text-sm font-semibold text-[#1A2620] sm:text-base"
            >
              Komentar (Opsional)
            </label>
            <span className="text-xs text-[#6A7D74] tabular-nums">
              {komentar.length}/500
            </span>
          </div>
          <textarea
            id="feedback-komentar"
            rows={4}
            maxLength={500}
            value={komentar}
            onChange={(e) => setKomentar(e.target.value)}
            placeholder="Ceritakan pengalamanmu selama sesi konseling..."
            className="w-full rounded-xl border border-[#D4DDD7] bg-[#FAFBF9] px-4 py-3 text-sm text-[#1A2620] placeholder:text-[#86968E] transition-colors focus:border-[#2D5A47] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2D5A47]/15"
          />
          <p className="text-xs text-[#6A7D74]">
            Penilaianmu membantu tim CampusCare meningkatkan kenyamanan dan mutu pendampingan mahasiswa.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-[#E7ECE6] pt-5 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4DDD7] bg-white px-5 py-2.5 text-sm font-semibold text-[#1A2620] hover:bg-[#F3F6F3] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2D5A47]"
          >
            <ArrowLeft className="h-4 w-4 text-[#52635B]" aria-hidden="true" />
            <span>Kembali</span>
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2D5A47] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#234738] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A47]"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Kirim Feedback</span>
          </button>
        </div>
      </form>
    </section>
  );
}
