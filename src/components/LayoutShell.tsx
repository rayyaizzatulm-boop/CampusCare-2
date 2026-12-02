import React, { useState } from 'react';
import {
  BookOpen,
  ClipboardList,
  Clock,
  Home,
  Info,
  Menu,
  MessageCircle,
  User,
  Users,
  X,
} from 'lucide-react';
import { MahasiswaProfile, NavMenuKey, PageId } from '../types/counseling';

interface LayoutShellProps {
  currentPage: PageId;
  student: MahasiswaProfile;
  onNavigateHistory: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { key: NavMenuKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'Beranda', label: 'Beranda', icon: Home },
  { key: 'Skrining', label: 'Skrining', icon: ClipboardList },
  { key: 'Konselor', label: 'Konselor', icon: Users },
  { key: 'Chat', label: 'Chat', icon: MessageCircle },
  { key: 'Riwayat', label: 'Riwayat', icon: Clock },
  { key: 'Artikel', label: 'Artikel', icon: BookOpen },
  { key: 'Akun', label: 'Akun', icon: User },
];

function CampusCareLogo() {
  return (
    <div className="flex items-center gap-3">
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2D5A47] text-white"
        aria-hidden="true"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 21C12 21 5 16.5 5 10.5C5 6.91015 7.91015 4 11.5 4C12.89 4 14.18 4.436 15.24 5.178C16.3 4.436 17.59 4 18.98 4C18.98 4 19 6.5 19 10.5C19 16.5 12 21 12 21Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 16.5V9.5M12 12.5C12 10.8 13.4 9.5 15.2 9.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span className="font-display text-lg font-bold tracking-tight text-[#1A2620] whitespace-nowrap shrink-0">
        CampusCare
      </span>
    </div>
  );
}

export function LayoutShell({
  currentPage,
  student,
  onNavigateHistory,
  children,
}: LayoutShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scopeNotice, setScopeNotice] = useState<NavMenuKey | null>(null);

  const breadcrumbLabel =
    currentPage === 'P001'
      ? 'Riwayat Sesi Konseling'
      : currentPage === 'P002'
        ? 'Berikan Feedback'
        : 'Feedback Berhasil';

  const handleNavClick = (key: NavMenuKey) => {
    setMobileMenuOpen(false);
    if (key === 'Riwayat') {
      setScopeNotice(null);
      onNavigateHistory();
      return;
    }
    setScopeNotice(key);
  };

  const renderNavList = () => (
    <nav aria-label="Navigasi Utama CampusCare" className="flex-1 space-y-1 px-3 py-4">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = item.key === 'Riwayat';
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => handleNavClick(item.key)}
            aria-current={isActive ? 'page' : undefined}
            className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A47] whitespace-nowrap shrink-0 ${
              isActive
                ? 'bg-[#EAF1ED] text-[#1F4535] font-semibold'
                : 'text-[#52635B] hover:bg-[#F0F4F1] hover:text-[#1A2620]'
            }`}
          >
            <Icon
              className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                isActive ? 'text-[#2D5A47]' : 'text-[#6A7D74] group-hover:text-[#2D5A47]'
              }`}
            />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F6F8F5] text-[#1A2620] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:sticky lg:top-0 lg:h-screen bg-white border-r border-[#E1E7E0]">
        <div className="flex h-16 items-center px-6 border-b border-[#E1E7E0]">
          <CampusCareLogo />
        </div>

        {renderNavList()}

        {/* Logged-in Student Profile Footer */}
        <div className="border-t border-[#E1E7E0] p-4">
          <div className="flex items-center gap-3 rounded-xl bg-[#F8FAF7] px-3 py-2.5 border border-[#E7ECE6]">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D6E4DC] text-xs font-semibold text-[#1F4535]">
              NP
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#1A2620]">{student.nama}</p>
              <p className="truncate text-xs text-[#52635B]">
                Mahasiswa · <span className="tabular-nums">{student.nim}</span>
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar (compact <= 56px, well under 15% mobile height cap) */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-white px-4 border-b border-[#E1E7E0] lg:hidden">
        <CampusCareLogo />
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Buka menu navigasi"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-[#1A2620] hover:bg-[#F0F4F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A47]"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu navigasi">
          <div
            className="fixed inset-0 bg-[#1A2620]/30 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 flex w-72 max-w-[82vw] flex-col bg-white shadow-xl border-r border-[#E1E7E0]">
            <div className="flex h-14 items-center justify-between px-5 border-b border-[#E1E7E0]">
              <CampusCareLogo />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Tutup menu navigasi"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-[#52635B] hover:bg-[#F0F4F1] focus-visible:outline-2 focus-visible:outline-[#2D5A47]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {renderNavList()}

            <div className="border-t border-[#E1E7E0] p-4">
              <div className="flex items-center gap-3 rounded-xl bg-[#F8FAF7] px-3 py-2.5 border border-[#E7ECE6]">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D6E4DC] text-xs font-semibold text-[#1F4535]">
                  NP
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#1A2620]">{student.nama}</p>
                  <p className="truncate text-xs text-[#52635B]">
                    Mahasiswa · <span className="tabular-nums">{student.nim}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Desktop Top Header */}
        <header className="hidden lg:flex h-16 items-center justify-between gap-8 bg-white px-8 border-b border-[#E1E7E0]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-[#52635B]">
            <button
              type="button"
              onClick={onNavigateHistory}
              className="hover:text-[#1A2620] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2D5A47] rounded"
            >
              Riwayat
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#1A2620] whitespace-nowrap shrink-0">
              {breadcrumbLabel}
            </span>
          </nav>

          <div className="flex items-center gap-3 text-sm text-[#52635B] whitespace-nowrap shrink-0">
            <span>{student.fakultas}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#1A2620]">{student.nama}</span>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <div className="mx-auto w-full max-w-4xl">
            {scopeNotice && (
              <div
                role="status"
                className="mb-6 flex flex-col gap-3 rounded-2xl border border-[#CBD9CF] bg-[#EEF4F0] px-4 py-3.5 text-sm text-[#1F4535] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-2.5 sm:items-center">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5A47] sm:mt-0" />
                  <p>
                    Menu <span className="font-semibold">{scopeNotice}</span> berada di luar cakupan prototipe ini.
                    Prototipe ini berfokus pada alur <span className="font-semibold">Memberikan Feedback Layanan Konseling</span> di menu Riwayat.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setScopeNotice(null)}
                  className="self-start sm:self-auto rounded-lg px-3 py-1.5 text-xs font-semibold text-[#1F4535] hover:bg-[#DFECE4] transition-colors whitespace-nowrap shrink-0"
                >
                  Tutup
                </button>
              </div>
            )}

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
