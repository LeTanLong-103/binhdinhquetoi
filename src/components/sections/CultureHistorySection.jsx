import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Crown, Shield, Sparkles } from 'lucide-react';
import { HISTORY_TIMELINE } from '../../data/history';
import Tilt3DCard from '../common/Tilt3DCard';

gsap.registerPlugin(ScrollTrigger);

export default function CultureHistorySection({ is3DEnabled }) {
  const sectionRef = useRef(null);
  const lineFillRef = useRef(null);
  const [expandedId, setExpandedId] = useState(HISTORY_TIMELINE[3].id);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.history-timeline-wrapper',
              start: 'top 72%',
              end: 'bottom 80%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray('.timeline-item').forEach((item, index) => {
        gsap.from(item, {
          x: index % 2 === 0 ? -45 : 45,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="culture-history"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-white/10 bg-ocean-900/35 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[520px] w-[520px] rounded-full bg-sun-500/10 blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sun-400/35 bg-sun-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sun-300">
            <Crown className="h-3.5 w-3.5" />
            <span>Dòng Chảy Nghìn Năm</span>
          </div>
          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
            Văn Hóa &amp; <span className="text-gradient-gold">Lịch Sử Bình Định</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-pearl/75 sm:text-base">
            Hành trình từ kinh đô Vijaya rực rỡ của văn hóa Chăm, tháp Bánh Ít, Tháp Đôi đến bản
            anh hùng ca Tây Sơn của Hoàng đế Quang Trung – Nguyễn Huệ, Võ cổ truyền và nghệ thuật
            Tuồng bất hủ.
          </p>
        </div>

        {/* Scroll-Animated Vertical Timeline */}
        <div className="history-timeline-wrapper relative">
          {/* Track & Animated Gold Fill Line */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2"
          >
            <div
              ref={lineFillRef}
              className="h-full w-full origin-top bg-gradient-to-b from-jade-400 via-sun-400 to-amber-500"
            />
          </div>

          <div className="space-y-14 sm:space-y-20">
            {HISTORY_TIMELINE.map((entry, idx) => {
              const isEven = idx % 2 === 0;
              const isExpanded = expandedId === entry.id;

              return (
                <div
                  key={entry.id}
                  className={`timeline-item relative grid items-center gap-8 pl-12 md:grid-cols-2 md:gap-14 md:pl-0`}
                >
                  {/* Timeline Node Dot */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-6 left-4 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 md:top-1/2 md:left-1/2 md:-translate-y-1/2 ${
                      isExpanded
                        ? 'border-sun-300 bg-sun-400 shadow-gold'
                        : 'border-jade-400 bg-ocean-950'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-white" />
                  </div>

                  {/* Image Block */}
                  <div className={isEven ? 'md:order-1' : 'md:order-2'}>
                    <Tilt3DCard
                      disabled={!is3DEnabled}
                      intensity={9}
                      className="group overflow-hidden rounded-3xl border border-white/15 bg-ocean-950/60 shadow-cinematic"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={entry.image}
                          alt={entry.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/85 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                          <span className="rounded-full border border-sun-400/40 bg-ocean-950/80 px-3 py-1 text-xs font-semibold text-sun-300 backdrop-blur-md">
                            {entry.era}
                          </span>
                          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-pearl/90 backdrop-blur-md">
                            {entry.tag}
                          </span>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </div>

                  {/* Narrative Block */}
                  <div className={isEven ? 'md:order-2' : 'md:order-1'}>
                    <div className="glass-panel rounded-3xl p-6 sm:p-8">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-jade-300">
                        <Shield className="h-3.5 w-3.5" />
                        <span>{entry.tag}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                        {entry.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-pearl/80 sm:text-base">
                        {entry.summary}
                      </p>

                      {isExpanded && (
                        <div className="mt-4 space-y-4 border-t border-white/10 pt-4">
                          <p className="text-sm leading-relaxed text-pearl/75">{entry.detail}</p>
                          <div className="flex flex-wrap gap-2">
                            {entry.highlights.map((hl) => (
                              <span
                                key={hl}
                                className="inline-flex items-center gap-1.5 rounded-full border border-sun-400/30 bg-sun-400/10 px-3 py-1 text-xs font-medium text-sun-200"
                              >
                                <Sparkles className="h-3 w-3 text-sun-300" />
                                {hl}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                        className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sun-300 transition hover:text-sun-200"
                      >
                        <span>{isExpanded ? 'Thu gọn tư liệu' : 'Đọc thêm tư liệu lịch sử'}</span>
                        <span>{isExpanded ? '↑' : '↓'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
