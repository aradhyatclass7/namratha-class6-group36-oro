import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { HomePage, PageId } from './components/HomePage';
import { QuizPage } from './components/QuizPage';
import { SignsPage } from './components/SignsPage';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'signs', label: 'Road Signs' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'about', label: 'About' },
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'signs' || hash === 'quiz' || hash === 'about' || hash === 'home') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [page, setPage] = useState<PageId>(getInitialPage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleHashChange = () => {
      setPage(getInitialPage());
      setMobileMenuOpen(false);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (target: PageId) => {
    setPage(target);
    setMobileMenuOpen(false);
    if (window.location.hash !== `#${target}`) {
      window.location.hash = target;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8fa] text-[#161d24]">
      {/* Top Navigation Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
            className="font-display text-lg font-extrabold tracking-tight text-[#161d24] whitespace-nowrap shrink-0"
          >
            Road Safety Heroes
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = page === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.id);
                  }}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#161d24] font-bold border-[#f5b400]'
                      : 'border-transparent hover:text-[#161d24] hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (+ mobile menu toggle on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('quiz')}
              className="hidden md:inline-flex items-center px-4 py-2 rounded-lg bg-[#161d24] text-white text-xs font-bold hover:bg-[#26313c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Take Quiz
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#161d24] hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden bg-white border-t border-slate-200 px-4 py-3 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = page === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.id);
                  }}
                  className={`px-3 py-2.5 rounded-lg text-sm font-semibold ${
                    active
                      ? 'bg-[#f5b400]/20 text-[#161d24]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {page === 'home' && <HomePage onNavigate={navigate} />}
        {page === 'signs' && <SignsPage onNavigate={navigate} />}
        {page === 'quiz' && <QuizPage />}
        {page === 'about' && <AboutPage />}
      </main>

      {/* Clean Footer */}
      <footer className="mt-8 bg-[#161d24] text-slate-300">
        <div className="zebra-stripe-amber" aria-hidden="true" />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-bold text-white">Road Safety Heroes</p>
            <p className="text-xs text-slate-400 mt-1">
              Class 6 educational guide for staying safe on Indian roads · Emergency: 112 · Ambulance: 108
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.id);
                }}
                className="text-slate-300 hover:text-[#f5b400] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
