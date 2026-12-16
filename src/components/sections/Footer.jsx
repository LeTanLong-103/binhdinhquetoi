import React from 'react';
import { ArrowUp, Compass, Facebook, Globe, Instagram, Mail, MapPin, Youtube } from 'lucide-react';

const FOOTER_LINKS = [
  { href: '#hero', label: 'Trang chủ' },
  { href: '#landmarks', label: 'Danh lam thắng cảnh' },
  { href: '#culture-history', label: 'Văn hóa & Lịch sử' },
  { href: '#cuisine', label: 'Ẩm thực Bình Định' },
  { href: '#people', label: 'Con người & Cuộc sống' },
  { href: '#map-3d', label: 'Bản đồ du lịch 3D' },
  { href: '#gallery', label: 'Thư viện hình ảnh' },
];

const SOCIAL_LINKS = [
  {
    name: 'Facebook Du lịch Bình Định',
    href: 'https://www.facebook.com',
    icon: Facebook,
  },
  {
    name: 'Instagram Quy Nhơn',
    href: 'https://www.instagram.com',
    icon: Instagram,
  },
  {
    name: 'YouTube Khám phá Bình Định',
    href: 'https://www.youtube.com',
    icon: Youtube,
  },
  {
    name: 'Cổng thông tin Du lịch',
    href: 'https://dulichbinhdinh.com.vn',
    icon: Globe,
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-ocean-950 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-12 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sun-400/40 bg-gradient-to-br from-ocean-700 to-ocean-950 shadow-gold">
                <Compass className="h-6 w-6 text-sun-300" />
              </div>
              <div>
                <div className="font-display text-xl font-bold tracking-wider text-white">
                  BÌNH ĐỊNH – MIỀN ĐẤT VÕ
                </div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-jade-400">
                  The Land of Culture &amp; Nature
                </div>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-pearl/70">
              Cổng trải nghiệm du lịch, văn hóa và lịch sử tỉnh Bình Định với không gian 3D tương
              tác, kết nối tinh hoa biển đảo Quy Nhơn cùng hào khí Tây Sơn ngàn đời.
            </p>

            <div className="glass-gold inline-block rounded-2xl px-4 py-3 text-sm font-semibold text-sun-200">
              “Bình Định – Điểm đến của những trải nghiệm đáng nhớ”
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-jade-300">
              Điều hướng khám phá
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-sm text-pearl/75 transition hover:text-sun-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4 md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-jade-300">
              Kết nối &amp; Thông tin
            </h3>
            <div className="space-y-2 text-sm text-pearl/75">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun-300" />
                <span>TP. Quy Nhơn, Tỉnh Bình Định, Việt Nam</span>
              </p>
              <a
                href="mailto:khampha@binhdinh-tourism.vn"
                className="flex items-center gap-2 transition hover:text-sun-300"
              >
                <Mail className="h-4 w-4 shrink-0 text-jade-400" />
                <span>khampha@binhdinh-tourism.vn</span>
              </a>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-pearl/80 transition hover:-translate-y-0.5 hover:border-sun-400 hover:bg-sun-400/15 hover:text-sun-300"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-pearl/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Bình Định – The Land of Culture &amp; Nature.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-semibold text-pearl/85 transition hover:border-jade-400 hover:text-jade-300"
          >
            <span>Về đầu trang</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
