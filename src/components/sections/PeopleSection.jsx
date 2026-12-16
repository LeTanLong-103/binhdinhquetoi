import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sun, Waves } from 'lucide-react';
import { PEOPLE_STORIES } from '../../data/people';

export default function PeopleSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = PEOPLE_STORIES[selectedIndex];

  return (
    <section
      id="people"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-ocean-900/40 via-ocean-950 to-ocean-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-jade-400/35 bg-jade-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-jade-300">
              <Heart className="h-3.5 w-3.5" />
              <span>Hồn Cốt Miền Trung</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Con Người &amp; <span className="text-gradient-ocean">Nhịp Sống Xứ Nẫu</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-pearl/75 sm:text-base">
            Chân chất, kiên cường và hiếu khách — vẻ đẹp của Bình Định không chỉ nằm ở biển xanh
            cát trắng, mà còn tỏa sáng qua từng nụ cười ngư dân và lễ hội truyền thống.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Story Tabs */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {PEOPLE_STORIES.map((story, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`group rounded-2xl border p-5 text-left transition-all duration-300 ${
                    active
                      ? 'border-sun-400/60 bg-gradient-to-r from-ocean-800/80 to-ocean-900/90 shadow-gold'
                      : 'border-white/10 bg-white/[0.03] hover:border-jade-400/40 hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
                    <span className={active ? 'text-sun-300' : 'text-jade-300'}>
                      {story.category}
                    </span>
                    <span className="font-mono text-pearl/45">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white group-hover:text-sun-200">
                    {story.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-pearl/70">
                    {story.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Cinematic Story Viewer */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="glass-panel flex h-full flex-col overflow-hidden rounded-3xl shadow-cinematic"
              >
                <div className="relative h-72 overflow-hidden sm:h-96">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/20 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-jade-400/40 bg-ocean-950/80 px-3.5 py-1 text-xs font-semibold text-jade-300 backdrop-blur-md">
                      <Waves className="h-3.5 w-3.5" />
                      {current.stats}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sun-400/40 bg-ocean-950/80 px-3 py-1 text-xs text-sun-300 backdrop-blur-md">
                      <Sun className="h-3.5 w-3.5" />
                      Bình Định
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <blockquote className="font-display text-xl italic leading-relaxed text-sun-200 sm:text-2xl">
                      {current.quote}
                    </blockquote>
                    <p className="mt-4 text-sm leading-relaxed text-pearl/80 sm:text-base">
                      {current.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-pearl/60">
                    <span>Đời sống &amp; Văn hóa bản địa Bình Định</span>
                    <div className="flex gap-1.5">
                      {PEOPLE_STORIES.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSelectedIndex(idx)}
                          aria-label={`Xem câu chuyện ${s.title}`}
                          className={`h-2 rounded-full transition-all ${
                            idx === selectedIndex ? 'w-7 bg-sun-400' : 'w-2 bg-white/25'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
