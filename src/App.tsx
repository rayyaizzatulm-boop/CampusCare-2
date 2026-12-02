import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CURRENT_STUDENT, INITIAL_SESSIONS } from './data/mockSessions';
import { FeedbackData, PageId, SesiKonseling } from './types/counseling';
import { LayoutShell } from './components/LayoutShell';
import { SessionDetailModal } from './components/SessionDetailModal';
import { SessionHistoryPage } from './pages/SessionHistoryPage';
import { FeedbackFormPage } from './pages/FeedbackFormPage';
import { FeedbackSuccessPage } from './pages/FeedbackSuccessPage';

function formatIndonesianTimestamp(date: Date): string {
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${year}, ${hours}:${minutes} WIB`;
}

export default function App() {
  const [student] = useState(CURRENT_STUDENT);
  const [sessions, setSessions] = useState<SesiKonseling[]>(INITIAL_SESSIONS);
  const [currentPage, setCurrentPage] = useState<PageId>('P001');
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [detailSessionId, setDetailSessionId] = useState<string | null>(null);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) ?? null,
    [sessions, activeSessionId]
  );

  const detailSession = useMemo(
    () => sessions.find((s) => s.id === detailSessionId) ?? null,
    [sessions, detailSessionId]
  );

  const handleStartFeedback = (sessionId: string) => {
    const target = sessions.find((s) => s.id === sessionId);
    if (!target || !student.isLoggedIn) return;
    setDetailSessionId(null);
    setActiveSessionId(sessionId);
    setCurrentPage('P002');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitFeedback = (
    sessionId: string,
    rating: 1 | 2 | 3 | 4 | 5,
    komentar: string
  ) => {
    if (!student.isLoggedIn) return;
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return;

    const target = sessions.find((s) => s.id === sessionId);
    if (!target || target.status !== 'SELESAI' || target.feedback) {
      return;
    }

    const newFeedback: FeedbackData = {
      id: `fb-${Date.now()}`,
      sesiId: sessionId,
      rating,
      komentar: komentar.length > 0 ? komentar : undefined,
      tanggalKirim: formatIndonesianTimestamp(new Date()),
    };

    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, feedback: newFeedback } : s))
    );
    setActiveSessionId(sessionId);
    setCurrentPage('P003');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnToHistory = () => {
    setCurrentPage('P001');
    setActiveSessionId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <LayoutShell
      currentPage={currentPage}
      student={student}
      onNavigateHistory={handleReturnToHistory}
    >
      <AnimatePresence mode="wait">
        {currentPage === 'P001' && (
          <motion.div
            key="P001"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <SessionHistoryPage
              sessions={sessions}
              onViewDetail={(session) => setDetailSessionId(session.id)}
              onStartFeedback={handleStartFeedback}
            />
          </motion.div>
        )}

        {currentPage === 'P002' && activeSession && (
          <motion.div
            key="P002"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <FeedbackFormPage
              session={activeSession}
              isLoggedIn={student.isLoggedIn}
              onSubmitFeedback={handleSubmitFeedback}
              onBack={handleReturnToHistory}
            />
          </motion.div>
        )}

        {currentPage === 'P003' && activeSession && (
          <motion.div
            key="P003"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <FeedbackSuccessPage
              session={activeSession}
              onReturnToHistory={handleReturnToHistory}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <SessionDetailModal
        session={detailSession}
        onClose={() => setDetailSessionId(null)}
        onGiveFeedback={handleStartFeedback}
      />
    </LayoutShell>
  );
}
