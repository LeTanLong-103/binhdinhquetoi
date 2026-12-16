import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, MapPin, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/gallery';
import Tilt3DCard from '../common/Tilt3DCard';

const CATEGORIES = ['Tất cả', 'Thiên nhiên', 'Biển đảo', 'Di sản', 'Văn hóa', 'Ẩm thực', 'Con người'];

export default function GallerySection({ is3DEnabled }) {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Tất cả') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const currentPhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-t border-white/10 bg-ocean-900/25 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sun-400/35 bg-sun-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sun-300">
              <Camera className="h-3.5 w-3.5" />
              <span>Khoảnh Khắc Nghệ Thuật</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Thư Viện <span className="text-gradient-gold">Hình Ảnh 3D</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? 'bg-jade-400 text-ocean-950 shadow-jade'
                    : 'border border-white/15 bg-white/5 text-pearl/80 hover:border-sun-400/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Columns Grid with 3D Cursor Tilt */}
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {filteredItems.map((item, idx) => (
            <div key={item.id} className="break-inside-avoid">
              <Tilt3DCard
                disabled={!is3DEnabled}
                intensity={12}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ocean-950 shadow-cinematic"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full text-left"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                        item.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/90 via-ocean-950/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                    <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-ocean-950/75 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span className="inline-block rounded-full bg-jade-400/20 px-2.5 py-0.5 text-[10px] font-semibold text-jade-300 backdrop-blur-sm">
                        {item.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-pearl/70">
                        <MapPin className="h-3 w-3 text-sun-300" />
                        {item.location}
                      </p>
                    </div>
                  </div>
                </button>
              </Tilt3DCard>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {currentPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ocean-950/95 p-4 backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Đóng ảnh"
              className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-sun-400 hover:text-ocean-950"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
              }}
              aria-label="Ảnh trước"
              className="absolute left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ocean-950/80 text-white transition hover:border-sun-400 hover:text-sun-300 sm:left-8"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={currentPhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-ocean-900/90 shadow-cinematic"
            >
              <img
                src={currentPhoto.image}
                alt={currentPhoto.title}
                className="max-h-[75vh] w-full object-contain bg-ocean-950"
              />
              <div className="flex flex-col gap-2 border-t border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {currentPhoto.title}
                  </h3>
                  <p className="text-sm text-pearl/75">{currentPhoto.caption}</p>
                </div>
                <div className="text-right font-mono text-xs text-jade-300">
                  {lightboxIndex + 1} / {filteredItems.length}
                </div>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
              }}
              aria-label="Ảnh tiếp theo"
              className="absolute right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-ocean-950/80 text-white transition hover:border-sun-400 hover:text-sun-300 sm:right-8"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
