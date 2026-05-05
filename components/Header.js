'use client';

import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTarget, setActiveTarget] = useState('#beranda');

  const navItems = [
    { href: '#beranda', label: 'Home' },
    { href: '#tentang', label: 'About' },
    { href: '#program', label: 'Services' },
    { href: '#asatidz', label: 'Team' },
    { href: '#hubungi', label: 'Contact' },
  ];

  const handleNavClick = (e) => {
    e.preventDefault();
    const target = e.currentTarget.getAttribute('href');

    e.currentTarget.style.position = 'relative';
    const span = document.createElement('span');
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    span.style.width = span.style.height = size + 'px';
    span.style.left = x + 'px';
    span.style.top = y + 'px';
    span.className = 'absolute rounded-full pointer-events-none bg-white opacity-50 animate-ripple';
    e.currentTarget.appendChild(span);

    setTimeout(() => span.remove(), 600);
    setActiveTarget(target);
    setIsOpen(false);

    window.history.pushState(null, '', target);
    document.querySelector(target)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const getNavClassName = (href, mobile = false) => {
    const isActive = activeTarget === href;
    const baseClassName = mobile
      ? 'nav-link block rounded px-3 py-2 hover:bg-slate-800 hover:text-amber-300'
      : 'nav-link relative rounded-full px-3 py-2 hover:text-amber-300';

    return [
      baseClassName,
      isActive ? 'nav-link-active text-amber-300' : '',
      'transition duration-300 ease-out active:scale-95',
    ].join(' ');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-700 bg-slate-950/95 shadow-lg backdrop-blur-lg animate-fade-in-down">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 md:py-4 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3 animate-fade-in-left">
            <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-xs sm:text-sm font-bold text-white animate-glow">
              LI
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-white">Lorem Ipsum</h1>
              <p className="text-xs text-amber-300">Dolor Sit Amet</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 sm:gap-8 text-sm text-slate-300 md:flex animate-fade-in-down animate-delay-100">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={handleNavClick} className={getNavClassName(item.href)}>
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-100 md:hidden hover:bg-slate-700 transition"
            aria-label="Menu toggle"
          >
            <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <nav className="mt-3 space-y-1 rounded-lg bg-slate-900 p-3 text-sm text-slate-300 md:hidden animate-slide-in-scale sm:mt-4 sm:p-4">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={handleNavClick} className={getNavClassName(item.href, true)}>
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
