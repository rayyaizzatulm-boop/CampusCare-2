import { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Eye, MessageSquarePlus, ShieldCheck } from 'lucide-react';
import { SesiKonseling, StatusSesi } from '../types/counseling';
import { StarRatingDisplay } from '../components/StarRating';

interface SessionHistoryPageProps {
  sessions: SesiKonseling[];
  onViewDetail: (session: SesiKonseling) => void;
  onStartFeedback: (sessionId: string) => void;
}

type FilterOption = 'SEMUA' | StatusSesi;

export function SessionHistoryPage({
  sessions,
  onViewDetail,
  onStartFeedback,
}: SessionHistoryPageProps) {
  const [filter, setFilter] = useState<FilterOption>('SEMUA');

  const counts = useMemo(() => {
    const selesai = sessions.filter((s) => s.status === 'SELESAI').length;
    const terjadwal = sessions.filter((s) => s.status === 'TERJADWAL').length;
    return {
      SEMUA: sessions.length,
      SELESAI: selesai,
      TERJADWAL: terjadwal,
    };
  }, [sessions]);

  const filteredSessions = useMemo(() => {
    if (filter === 'SEMUA') return sessions;
    return sessions.filter((s) => s.status === filter);
  }, [sessions, filter]);

  return (
    <section aria-labelledby="page-title-riwayat" className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1
            id="page-title-riwayat"
            className="font-display text-2xl font-bold tracking-tight text-[#1A2620] sm:text-3xl text-balance"
          >
            Riwayat Sesi Konseling
          </h1>
          <p className="mt-1.5 text-sm text-[#52635B] sm:text-base">
            Pantau jadwal konselingmu dan berikan penilaian untuk sesi yang telah selesai.
          </p>
        </div>

        {/* Segmented Filter Control */}
        <div
          role="tablist"
          aria-label="Filter status sesi konseling"
          className="inline-flex items-center gap-1 self-start rounded-xl border border-[#E1E7E0] bg-white p-1"
        >
          {(
            [
              { key: 'SEMUA', label: 'Semua' },
              { key: 'SELESAI', label: 'Selesai' },
              { key: 'TERJADWAL', label: 'Terjadwal' },
            ] as const
          ).map((tab) => {
            const isActive = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2D5A47] ${
                  isActive
                    ? 'bg-[#2D5A47] text-white'
                    : 'text-[#52635B] hover:bg-[#F2F6F3] hover:text-[#1A2620]'
                }`}
              >
                {tab.label} (<span className="tabular-nums">{counts[tab.key]}</span>)
              </button>
            );
          })}
        </div>
      </div>

      {/* Session Cards List */}
      {filteredSessions.length === 0 ? (
        <div className="rounded-2xl border border-[#E1E7E0] bg-white px-6 py-12 text-center">
          <p className="font-display text-base font-semibold text-[#1A2620]">
            Tidak ada sesi pada kategori ini
          </p>
          <p className="mt-1 text-sm text-[#52635B]">
            Coba pilih filter lain untuk melihat daftar sesi konselingmu.
          </p>
          <button
            type="button"
            onClick={() => setFilter('SEMUA')}
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-[#2D5A47] px-4 py-2 text-sm font-semibold text-white hover:bg-[#234738] transition-colors whitespace-nowrap shrink-0"
          >
            Tampilkan Semua Sesi
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSessions.map((session) => {
            const isCompleted = session.status === 'SELESAI';
            const hasFeedback = Boolean(session.feedback);

            return (
              <article
                key={session.id}
                className="rounded-2xl border border-[#E1E7E0] bg-white p-5 transition-colors duration-150 hover:border-[#C5D4CA] sm:p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  {/* Left: Counselor & Schedule Info */}
                  <div className="flex items-start gap-4 min-w-0">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF1ED] font-display text-sm font-bold text-[#2D5A47]"
                      aria-hidden="true"
                    >
                      {session.konselorInisial}
                    </div>

                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="font-display text-base font-bold text-[#1A2620] sm:text-lg">
                          {session.konselorNama}
                        </h2>
                        {/* Session Status Badge */}
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-0.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 ${
                            isCompleted
                              ? 'bg-[#E7F3EC] text-[#1D6543]'
                              : 'bg-[#FBF3E2] text-[#875817]'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{session.status}</span>
                        </span>
                      </div>

                      <p className="text-sm text-[#495B53]">{session.spesialisasi}</p>

                      {/* Date, time & mode metadata as clean unboxed inline text */}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-[#52635B] sm:text-sm">
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <Calendar className="h-3.5 w-3.5 text-[#5E8371]" aria-hidden="true" />
                          {session.tanggalLabel}
                        </span>
                        <span aria-hidden="true" className="text-[#C5CFC9]">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <Clock className="h-3.5 w-3.5 text-[#5E8371]" aria-hidden="true" />
                          {session.waktuLabel}
                        </span>
                        {session.anonim && (
                          <>
                            <span aria-hidden="true" className="text-[#C5CFC9]">
                              ·
                            </span>
                            <span className="inline-flex items-center gap-1 text-[#2D5A47] font-medium">
                              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              Mode Anonim
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions & Feedback Status */}
                  <div className="flex flex-col items-stretch gap-2.5 sm:items-end sm:shrink-0">
                    {isCompleted && hasFeedback && session.feedback && (
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-[#D4E3D9] bg-[#F2F7F4] px-3 py-1.5 sm:justify-end">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F6E4A] whitespace-nowrap">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Feedback Terkirim
                        </span>
                        <span aria-hidden="true" className="text-[#BDCEC3]">
                          ·
                        </span>
                        <StarRatingDisplay rating={session.feedback.rating} size="sm" />
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                      <button
                        type="button"
                        onClick={() => onViewDetail(session)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#D4DDD7] bg-white px-4 py-2 text-sm font-medium text-[#1A2620] hover:bg-[#F3F6F3] transition-colors whitespace-nowrap shrink-0 sm:flex-initial focus-visible:outline-2 focus-visible:outline-[#2D5A47]"
                      >
                        <Eye className="h-4 w-4 text-[#52635B]" aria-hidden="true" />
                        <span>Lihat Detail</span>
                      </button>

                      {isCompleted && !hasFeedback && (
                        <button
                          type="button"
                          onClick={() => onStartFeedback(session.id)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#2D5A47] px-4 py-2 text-sm font-semibold text-white hover:bg-[#234738] transition-colors whitespace-nowrap shrink-0 sm:flex-initial focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A47]"
                        >
                          <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                          <span>Beri Feedback</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
