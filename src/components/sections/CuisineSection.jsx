import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Sparkles, UtensilsCrossed } from 'lucide-react';
import { CUISINE_ITEMS } from '../../data/cuisine';
import Tilt3DCard from '../common/Tilt3DCard';

gsap.registerPlugin(ScrollTrigger);

export default function CuisineSection({ is3DEnabled }) {
  const sectionRef = useRef(null);
  const [activeDish, setActiveDish] = useState(CUISINE_ITEMS[0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cuisine-card', {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cuisine-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="cuisine" ref={sectionRef} className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-sun-500/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sun-400/35 bg-sun-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sun-300">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>Tinh Hoa Ẩm Thực Xứ Nẫu</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Ẩm Thực <span className="text-gradient-gold">Bình Định</span>
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-pearl/75 sm:text-base">
            Hương vị mộc mạc mà nồng nàn nắng gió miền Trung: từ tôm đất nhảy giòn rụm trong chảo
            bánh xèo đến hương men nồng ấm của quốc tửu Bàu Đá.
          </p>
        </div>

        {/* Featured Active Dish Spotlight with Parallax Reveal */}
        <div className="glass-gold mb-12 overflow-hidden rounded-3xl p-4 shadow-cinematic sm:p-6">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-2xl lg:col-span-6">
              <img
                key={activeDish.id}
                src={activeDish.image}
                alt={activeDish.name}
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <span className="absolute top-4 left-4 rounded-full bg-sun-400 px-3 py-1 text-xs font-bold text-ocean-950">
                {activeDish.tag}
              </span>
            </div>

            <div className="space-y-4 px-2 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3 text-xs text-jade-300">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <MapPin className="h-3.5 w-3.5" />
                  {activeDish.origin}
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 font-mono text-sun-300">
                  {activeDish.priceRange}
                </span>
              </div>

              <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">
                {activeDish.name}
              </h3>

              <p className="text-sm leading-relaxed text-pearl/85 sm:text-base">
                {activeDish.shortDesc}
              </p>

              <div className="rounded-2xl border border-sun-400/25 bg-ocean-950/60 px-4 py-3 text-xs font-medium text-sun-200 sm:text-sm">
                <Sparkles className="mr-2 inline h-4 w-4 text-sun-300" />
                {activeDish.tastingNote}
              </div>
            </div>
          </div>
        </div>

        {/* 3D Interactive Dish Gallery Grid */}
        <div className="cuisine-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CUISINE_ITEMS.map((dish) => {
            const isActive = activeDish.id === dish.id;
            return (
              <div key={dish.id} className="cuisine-card">
                <Tilt3DCard
                  disabled={!is3DEnabled}
                  intensity={10}
                  className={`group cursor-pointer overflow-hidden rounded-3xl border transition-all duration-300 ${
                    isActive
                      ? 'border-sun-400 bg-ocean-900/80 shadow-gold'
                      : 'border-white/10 bg-ocean-950/70 hover:border-jade-400/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveDish(dish)}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/25 to-transparent" />
                      <span className="absolute bottom-3 left-4 rounded-full border border-white/15 bg-ocean-950/80 px-3 py-1 text-[11px] font-medium text-sun-300 backdrop-blur-md">
                        {dish.origin}
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-display text-xl font-bold text-white group-hover:text-sun-300">
                          {dish.name}
                        </h4>
                        <span className="text-[11px] font-semibold text-jade-300">
                          {isActive ? 'Đang xem' : 'Chi tiết →'}
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-pearl/70 sm:text-sm">
                        {dish.shortDesc}
                      </p>
                    </div>
                  </button>
                </Tilt3DCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
