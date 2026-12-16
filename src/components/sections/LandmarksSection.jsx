import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock, Compass, MapPin, Navigation, Sparkles, X } from 'lucide-react';
import { LANDMARKS } from '../../data/landmarks';
import Tilt3DCard from '../common/Tilt3DCard';

gsap.registerPlugin(ScrollTrigger);

export default function LandmarksSection({ is3DEnabled, onLocateOnMap }) {
  const sectionRef = useRef(null);
  const [selectedLandmark, setSelectedLandmark] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.landmark-card-reveal', {
        y: 55,
        opacity: 0,
        scale: 0.94,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.landmarks-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedLandmark(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="landmarks"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-96 w-[90%] -translate-x-1/2 rounded-full bg-jade-500/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-jade-400/35 bg-jade-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-jade-300">
              <Compass className="h-3.5 w-3.5" />
              <span>Thiên Nhiên Kỳ Vĩ</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Khám Phá <span className="text-gradient-ocean">Danh Lam Thắng Cảnh</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-pearl/75 sm:text-base">
            Từ những eo biển đá dựng đứng đón gió Đông đến bãi cát vàng nối liền đảo xanh, mỗi
            tọa độ là một kiệt tác thiên nhiên nguyên sơ của xứ Nẫu.
          </p>
        </div>

        <div className="landmarks-grid grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {LANDMARKS.map((item) => (
            <div key={item.id} className="landmark-card-reveal">
              <Tilt3DCard
                disabled={!is3DEnabled}
                className="glass-panel group flex h-full flex-col overflow-hidden rounded-3xl shadow-cinematic transition-shadow duration-500 hover:border-jade-400/45 hover:shadow-jade"
              >
                {/* Floating Image Frame */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.name} - ${item.location}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/20 to-transparent" />

                  <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-ocean-950/75 px-3 py-1 text-[11px] font-semibold text-sun-300 backdrop-blur-md">
                    {item.category}
                  </span>

                  <span className="absolute top-4 right-4 rounded-full border border-jade-400/40 bg-ocean-950/75 px-2.5 py-1 font-mono text-[10px] text-jade-300 backdrop-blur-md">
                    {item.coordinates.lat.toFixed(3)}°N, {item.coordinates.lon.toFixed(3)}°E
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-jade-300">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.location}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white transition-colors group-hover:text-sun-300">
                    {item.name}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-pearl/75">
                    {item.shortDesc}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedLandmark(item)}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-jade-500 to-ocean-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-ocean-950 transition-all duration-300 hover:scale-105 hover:from-sun-400 hover:to-amber-400"
                    >
                      <span>Khám phá chi tiết</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onLocateOnMap(item.id)}
                      title="Xem vị trí trên Bản đồ 3D"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-pearl/80 transition hover:border-sun-400/60 hover:bg-sun-400/15 hover:text-sun-300"
                    >
                      <Navigation className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Landmark Detail Modal */}
      <AnimatePresence>
        {selectedLandmark && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLandmark(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ocean-950/85 p-4 backdrop-blur-lg"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl shadow-cinematic"
            >
              <button
                type="button"
                onClick={() => setSelectedLandmark(null)}
                aria-label="Đóng chi tiết địa danh"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-ocean-950/80 text-white transition hover:bg-sun-400 hover:text-ocean-950"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative h-64 sm:h-80">
                <img
                  src={selectedLandmark.image}
                  alt={selectedLandmark.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/35 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="inline-block rounded-full bg-sun-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ocean-950">
                    {selectedLandmark.category}
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                    {selectedLandmark.name}
                  </h3>
                  <p className="text-sm text-jade-300">{selectedLandmark.subtitle}</p>
                </div>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs sm:grid-cols-3 sm:text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-jade-400" />
                    <div>
                      <div className="text-pearl/60">Vị trí</div>
                      <div className="font-semibold text-white">{selectedLandmark.location}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-sun-300" />
                    <div>
                      <div className="text-pearl/60">Khoảng cách</div>
                      <div className="font-semibold text-white">
                        {selectedLandmark.distanceFromCenter}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-jade-400" />
                    <div>
                      <div className="text-pearl/60">Thời điểm đẹp nhất</div>
                      <div className="font-semibold text-white">{selectedLandmark.bestTime}</div>
                    </div>
                  </div>
                </div>

                <p className="text-base leading-relaxed text-pearl/85">
                  {selectedLandmark.fullDesc}
                </p>

                <div>
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-sun-300">
                    <Sparkles className="h-4 w-4" />
                    <span>Điểm nhấn trải nghiệm</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedLandmark.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-3 rounded-xl border border-white/10 bg-ocean-900/40 px-4 py-2.5 text-sm text-pearl/90"
                      >
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-jade-400" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="font-mono text-xs text-jade-300">
                    Tọa độ GPS: {selectedLandmark.coordinates.lat}°N,{' '}
                    {selectedLandmark.coordinates.lon}°E
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const id = selectedLandmark.id;
                      setSelectedLandmark(null);
                      onLocateOnMap(id);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-sun-400 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-ocean-950 transition hover:bg-sun-300"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Xem trên Bản đồ 3D</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
