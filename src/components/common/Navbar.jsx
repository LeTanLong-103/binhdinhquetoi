import React, { useEffect, useState } from 'react';
import { Compass, Cpu, Menu, Sparkles, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#hero', label: 'Trang chủ' },
  { href: '#landmarks', label: 'Danh lam' },
  { href: '#culture-history', label: 'Văn hóa & Lịch sử' },
  { href: '#cuisine', label: 'Ẩm thực' },
  { href: '#people', label: 'Con người' },
  { href: '#map-3d', label: 'Bản đồ 3D' },
  { href: '#gallery', label: 'Thư viện' },
];

export default function Navbar({ is3DEnabled, onToggle3D, graphicsTier }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-ocean-950/85 py-3 shadow-cinematic backdrop-blur-xl'
          : 'bg-gradient-to-b from-ocean-950/80 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="group flex items-center gap-3"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-sun-400/40 bg-gradient-to-br from-ocean-700 to-ocean-950 shadow-gold transition-transform duration-300 group-hover:scale-105">
            <Compass className="h-5 w-5 text-sun-300 transition-transform duration-500 group-hover:rotate-45" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-wider text-white">
              BÌNH ĐỊNH
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.24em] text-jade-400">
              Miền Đất Võ • Việt Nam
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Điều hướng chính">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-pearl/80 transition-colors hover:bg-white/10 hover:text-sun-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggle3D}
            title="Chuyển đổi chế độ 3D WebGL hoặc chế độ Tiết kiệm cho thiết bị yếu"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
              is3DEnabled
                ? 'border-jade-400/50 bg-jade-500/15 text-jade-300 hover:bg-jade-500/25'
                : 'border-sun-400/50 bg-sun-500/15 text-sun-300 hover:bg-sun-500/25'
            }`}
          >
            {is3DEnabled ? (
              <>
                <Sparkles className="h-3.5 w-3.5" />
                <span>3D {graphicsTier === 'high' ? 'Ultra' : 'Mượt'}</span>
              </>
            ) : (
              <>
                <Cpu className="h-3.5 w-3.5" />
                <span>Chế độ nhẹ</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-pearl lg:hidden"
            aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-ocean-950/95 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-pearl/90 transition hover:bg-white/10 hover:text-sun-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
