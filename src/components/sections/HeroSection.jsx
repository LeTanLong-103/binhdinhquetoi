import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Compass, Globe2, MapPin, Sparkles } from 'lucide-react';
import ThreeErrorBoundary from '../common/ThreeErrorBoundary';

const HeroOceanCanvas = lazy(() => import('../three/HeroOceanCanvas'));
const BinhDinhGlobeCanvas = lazy(() => import('../three/BinhDinhGlobeCanvas'));

const DUST_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${5 + ((i * 19) % 90)}%`,
  top: `${22 + ((i * 23) % 68)}%`,
  size: `${3 + (i % 4)}px`,
  duration: `${6 + (i % 6)}s`,
  delay: `${(i * 0.45) % 4}s`,
}));

export default function HeroSection({ is3DEnabled, graphicsTier, onExploreClick }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [focusGlobe, setFocusGlobe] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 38,
        opacity: 0,
        duration: 1.05,
        stagger: 0.14,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current = { x: nx, y: -ny };

    if (bgRef.current) {
      gsap.to(bgRef.current, {
        x: -nx * 18,
        y: -ny * 12,
        rotateY: nx * 1.8,
        rotateX: -ny * 1.4,
        duration: 0.9,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden pt-24 pb-16"
    >
      {/* Fullscreen Quy Nhon Bay Photo with 3D Mouse Parallax */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute -inset-6 z-0 will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <img
          src="/images/hero-quynhon.jpg"
          alt="Toàn cảnh biển Quy Nhơn, Bình Định lúc bình minh"
          className="h-full w-full object-cover object-center brightness-[0.68] saturate-[1.15]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/75 via-ocean-950/35 to-ocean-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-950/85 via-ocean-950/35 to-transparent" />
      </div>

      {/* Sunlight Flare & Drifting Cloud Layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="animate-sun-pulse absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-sun-400/25 blur-[95px]" />
        <div className="animate-cloud-drift absolute -top-12 left-[-10%] h-64 w-[120%] bg-gradient-to-r from-transparent via-white/10 to-transparent blur-3xl" />
        <div className="animate-cloud-drift absolute top-24 left-[-5%] h-48 w-[110%] bg-gradient-to-r from-transparent via-jade-400/10 to-transparent blur-2xl [animation-delay:-11s]" />

        {/* Floating Golden Light Dust */}
        {DUST_PARTICLES.map((p) => (
          <span
            key={p.id}
            className="animate-float-particle absolute rounded-full bg-sun-300/70 blur-[0.5px]"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* 3D Animated Ocean Waves Canvas */}
      {is3DEnabled && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[54vh] opacity-90">
          <ThreeErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <HeroOceanCanvas pointer={pointerRef} tier={graphicsTier} />
            </Suspense>
          </ThreeErrorBoundary>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Hero Typography */}
        <div className="lg:col-span-7">
          <div className="hero-reveal mb-6 inline-flex items-center gap-2 rounded-full border border-sun-400/35 bg-ocean-950/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-sun-300 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-sun-300" />
            <span>Duyên Hải Miền Trung • Việt Nam</span>
          </div>

          <h1 className="hero-reveal font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="block">BÌNH ĐỊNH</span>
            <span className="text-gradient-gold mt-1 block">MIỀN ĐẤT VÕ</span>
          </h1>

          <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-pearl/85 sm:text-xl">
            Nơi hội tụ tinh hoa văn hóa, lịch sử và vẻ đẹp thiên nhiên Việt Nam. Từ những vịnh biển
            hai màu ngọc bích đến dấu ấn kinh đô Champa và hào khí Tây Sơn bất diệt.
          </p>

          {/* CTA & Quick Stats */}
          <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreClick}
              className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-sun-400 via-sun-300 to-amber-400 px-8 py-4 text-sm font-bold uppercase tracking-wider text-ocean-950 shadow-gold transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_18px_40px_-8px_rgba(250,204,21,0.55)] active:translate-y-0"
            >
              <span>KHÁM PHÁ NGAY</span>
              <ArrowDownRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-0.5" />
            </button>

            <a
              href="#map-3d"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#map-3d')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-ocean-900/60 px-6 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-jade-400/60 hover:bg-ocean-800/75"
            >
              <MapPin className="h-4 w-4 text-jade-400" />
              <span>Bản đồ du lịch 3D</span>
            </a>
          </div>

          <div className="hero-reveal mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-6">
            <div>
              <div className="font-display text-2xl font-bold text-sun-300 sm:text-3xl">134 km</div>
              <div className="mt-0.5 text-xs text-pearl/70 sm:text-sm">Đường bờ biển ngọc</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-jade-400 sm:text-3xl">8 cụm</div>
              <div className="mt-0.5 text-xs text-pearl/70 sm:text-sm">Tháp Chăm nghìn năm</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">1771</div>
              <div className="mt-0.5 text-xs text-pearl/70 sm:text-sm">Khởi nghĩa Tây Sơn</div>
            </div>
          </div>
        </div>

        {/* Right Interactive 3D Globe Showcase */}
        <div className="hero-reveal lg:col-span-5">
          <div className="glass-panel relative overflow-hidden rounded-3xl p-4 shadow-cinematic sm:p-5">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-jade-400">
                <Globe2 className="h-4 w-4" />
                <span>Địa Cầu 3D Tương Tác</span>
              </div>
              <button
                type="button"
                onClick={() => setFocusGlobe((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-sun-400/40 bg-sun-400/15 px-3 py-1 text-[11px] font-semibold text-sun-300 transition hover:bg-sun-400/25"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>{focusGlobe ? 'Xoay tự do' : 'Định vị Quy Nhơn'}</span>
              </button>
            </div>

            <div className="relative h-[300px] w-full sm:h-[360px]">
              {is3DEnabled ? (
                <ThreeErrorBoundary
                  fallback={
                    <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-ocean-900/60 p-6 text-center">
                      <Globe2 className="mb-3 h-12 w-12 text-jade-400" />
                      <p className="text-sm font-medium text-pearl">
                        Quy Nhơn – Bình Định (13.78°N, 109.22°E)
                      </p>
                      <p className="mt-1 text-xs text-pearl/65">
                        Trung tâm duyên hải Nam Trung Bộ Việt Nam
                      </p>
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div className="flex h-full items-center justify-center text-xs text-jade-300">
                        Đang khởi tạo địa cầu 3D...
                      </div>
                    }
                  >
                    <BinhDinhGlobeCanvas focusTarget={focusGlobe} tier={graphicsTier} />
                  </Suspense>
                </ThreeErrorBoundary>
              ) : (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-ocean-900/50 p-6 text-center">
                  <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full border border-jade-400/40 bg-jade-500/10">
                    <Globe2 className="h-10 w-10 text-jade-400" />
                  </div>
                  <p className="font-display text-xl font-bold text-sun-300">
                    Bình Định • 13.78°N, 109.22°E
                  </p>
                  <p className="mt-2 text-xs text-pearl/70">
                    Chế độ nhẹ đang bật. Bật lại chế độ 3D trên thanh điều hướng để xoay địa cầu trực
                    tiếp.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-pearl/70">
              <span>Kéo chuột để xoay 360°</span>
              <span className="font-mono text-jade-300">13°46′N • 109°13′E</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
