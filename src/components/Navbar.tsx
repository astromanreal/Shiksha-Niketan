import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, SCHOOL_INFO } from '../data/schoolData';
import type { PageRoute } from '../types';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({
  currentRoute,
  onNavigate,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === 'dark';

  const handleNav = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF7]/95 dark:bg-[#0F141F]/95 backdrop-blur-md border-b border-[#1D2433]/10 dark:border-white/10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl sm:text-[22px] font-bold tracking-tight text-[#1E3A8A] dark:text-[#93C5FD] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF] dark:focus-visible:outline-[#60A5FA] rounded"
        >
          {SCHOOL_INFO.name}
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#525B6E] dark:text-[#B4BED0]"
        >
          {NAV_LINKS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF] dark:focus-visible:outline-[#60A5FA] rounded ${
                  active
                    ? 'text-[#1E40AF] dark:text-[#93C5FD] font-semibold'
                    : 'hover:text-[#1D2433] dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#F59E0B] transition-opacity duration-150 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + primary CTA action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 sm:w-10 sm:h-10 rounded-full border border-[#1D2433]/12 dark:border-white/15 bg-white dark:bg-[#1B2436] text-[#1D2433] dark:text-[#FBBF24] hover:bg-[#F7F2E4] dark:hover:bg-[#243047] transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] dark:focus-visible:outline-[#60A5FA]"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('admissions')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] dark:focus-visible:outline-[#60A5FA]"
          >
            Enquire / Admissions
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#1D2433]/10 dark:border-white/15 text-[#1D2433] dark:text-[#F3F4F6] hover:bg-[#F7F2E4] dark:hover:bg-[#1B2436] transition-colors focus-visible:outline-2 focus-visible:outline-[#1E40AF]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#1D2433]/10 dark:border-white/10 bg-[#FFFDF7] dark:bg-[#0F141F] px-4 py-4 space-y-1 brochure-enter"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`w-full text-left px-4 py-3 rounded-xl text-[15px] font-medium transition-colors min-h-[44px] ${
              currentRoute === 'home'
                ? 'bg-[#EBF1FE] text-[#1E40AF] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD] font-semibold'
                : 'text-[#1D2433] dark:text-[#F3F4F6] hover:bg-[#F7F2E4] dark:hover:bg-[#1B2436]'
            }`}
          >
            Home
          </button>
          {NAV_LINKS.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => handleNav(item.route)}
              className={`w-full text-left px-4 py-3 rounded-xl text-[15px] font-medium transition-colors min-h-[44px] ${
                currentRoute === item.route
                  ? 'bg-[#EBF1FE] text-[#1E40AF] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD] font-semibold'
                  : 'text-[#1D2433] dark:text-[#F3F4F6] hover:bg-[#F7F2E4] dark:hover:bg-[#1B2436]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full text-left px-4 py-3 rounded-xl text-[15px] font-medium text-[#1D2433] dark:text-[#F3F4F6] hover:bg-[#F7F2E4] dark:hover:bg-[#1B2436] transition-colors min-h-[44px] flex items-center justify-between"
          >
            <span>{isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
            {isDark ? (
              <Sun className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
            )}
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleNav('admissions')}
              className="w-full py-3 px-5 rounded-full bg-[#1E40AF] dark:bg-[#2563EB] text-white font-semibold text-[15px] hover:bg-[#1E3A8A] dark:hover:bg-[#3B82F6] transition-colors min-h-[44px]"
            >
              Enquire / Admissions
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
