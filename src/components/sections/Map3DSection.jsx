import React, { Suspense, lazy, useMemo, useState } from 'react';
import { Compass, Layers, MapPin, Minus, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { MAP_MARKERS } from '../../data/landmarks';
import ThreeErrorBoundary from '../common/ThreeErrorBoundary';

const BinhDinhMapCanvas = lazy(() => import('../three/BinhDinhMapCanvas'));

const FILTER_OPTIONS = [
  { id: 'all', label: 'Tất cả địa danh' },
  { id: 'nature', label: 'Biển đảo & Thiên nhiên' },
  { id: 'heritage', label: 'Di sản & Lịch sử' },
  { id: 'culture', label: 'Làng chài bản địa' },
];

/**
 * Geographic 2D SVG Fallback Map using exact WGS-84 linear projection
 * so low-end devices still get accurate marker placement and interactivity.
 */
function Fallback2DMap({ markers, selectedMarker, onSelectMarker }) {
  const minLon = 108.85;
  const maxLon = 109.4;
  const minLat = 13.56;
  const maxLat = 14.0;

  const project = (lat, lon) => {
    const x = ((lon - minLon) / (maxLon - minLon)) * 760 + 40;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 420 + 40;
    return [x, y];
  };

  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl bg-gradient-to-br from-ocean-900 via-ocean-950 to-ocean-900 p-4">
      <svg viewBox="0 0 840 500" className="h-full w-full">
        {/* Stylized geographically accurate Binh Dinh coastline */}
        <path
          d="M 40 40 L 520 40 Q 540 160 510 220 Q 495 260 545 295 Q 530 355 505 460 L 40 460 Z"
          fill="#064e3b"
          fillOpacity="0.65"
          stroke="#2dd4bf"
          strokeWidth="2"
        />
        {/* Phuong Mai Peninsula */}
        <path
          d="M 555 85 Q 645 120 640 215 Q 635 280 585 285 Q 565 210 555 85 Z"
          fill="#0f766e"
          fillOpacity="0.72"
          stroke="#fde047"
          strokeWidth="1.5"
        />
        {/* Thi Nai Bridge */}
        <line x1="532" y1="242" x2="572" y2="225" stroke="#fde047" strokeWidth="3" />

        {markers.map((m) => {
          const [cx, cy] = project(m.coordinates.lat, m.coordinates.lon);
          const active = selectedMarker?.id === m.id;
          return (
            <g
              key={m.id}
              onClick={() => onSelectMarker(m)}
              className="cursor-pointer"
            >
              <circle
                cx={cx}
                cy={cy}
                r={active ? 12 : 8}
                fill={active ? '#fde047' : '#2dd4bf'}
                fillOpacity="0.28"
              />
              <circle
                cx={cx}
                cy={cy}
                r={active ? 6.5 : 4.5}
                fill={active ? '#fde047' : '#2dd4bf'}
                stroke="#02121f"
                strokeWidth="2"
              />
              <text
                x={cx + 10}
                y={cy + 4}
                fill={active ? '#fde047' : '#f8fafc'}
                fontSize="12"
                fontWeight="600"
              >
                {m.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function Map3DSection({
  is3DEnabled,
  graphicsTier,
  selectedMarkerId,
  onSelectMarkerId,
}) {
  const [filter, setFilter] = useState('all');
  const [zoomStep, setZoomStep] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);

  const visibleMarkers = useMemo(() => {
    if (filter === 'all') return MAP_MARKERS;
    return MAP_MARKERS.filter((m) => m.mapType === filter);
  }, [filter]);

  const selectedMarker = useMemo(
    () =>
      MAP_MARKERS.find((m) => m.id === selectedMarkerId) ||
      visibleMarkers[0] ||
      MAP_MARKERS[0],
    [selectedMarkerId, visibleMarkers]
  );

  const handleReset = () => {
    setFilter('all');
    setZoomStep(0);
    setResetSignal((prev) => prev + 1);
  };

  return (
    <section id="map-3d" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-jade-400/35 bg-jade-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-jade-300">
              <Compass className="h-3.5 w-3.5" />
              <span>Địa Lý Thực Tế WGS-84</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Bản Đồ <span className="text-gradient-ocean">Du Lịch Bình Định 3D</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  filter === opt.id
                    ? 'bg-sun-400 text-ocean-950 shadow-gold'
                    : 'border border-white/15 bg-white/5 text-pearl/80 hover:border-jade-400/50 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive 3D Map Canvas */}
          <div className="glass-panel relative h-[460px] overflow-hidden rounded-3xl shadow-cinematic sm:h-[560px] lg:col-span-8">
            {/* Map Controls Overlay */}
            <div className="absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ocean-950/85 px-3 py-1.5 text-[11px] font-medium text-pearl/90 backdrop-blur-md">
                <Layers className="h-3.5 w-3.5 text-jade-400" />
                <span>Kéo để xoay • Cuộn để phóng to/thu nhỏ • Nhấn Marker xem chi tiết</span>
              </span>
            </div>

            <div className="absolute right-4 bottom-4 z-20 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setZoomStep((z) => z + 1)}
                aria-label="Phóng to bản đồ"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-ocean-950/85 text-white backdrop-blur-md transition hover:border-sun-400 hover:text-sun-300"
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoomStep((z) => z - 1)}
                aria-label="Thu nhỏ bản đồ"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-ocean-950/85 text-white backdrop-blur-md transition hover:border-sun-400 hover:text-sun-300"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Đặt lại góc nhìn bản đồ"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-ocean-950/85 text-white backdrop-blur-md transition hover:border-jade-400 hover:text-jade-300"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            {/* Color Legend */}
            <div className="absolute bottom-4 left-4 z-20 hidden items-center gap-3 rounded-full border border-white/15 bg-ocean-950/85 px-3.5 py-1.5 text-[11px] text-pearl/85 backdrop-blur-md sm:flex">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-jade-400" />
                Biển đảo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                Di sản
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                Làng chài
              </span>
            </div>

            {is3DEnabled ? (
              <ThreeErrorBoundary
                fallback={
                  <Fallback2DMap
                    markers={visibleMarkers}
                    selectedMarker={selectedMarker}
                    onSelectMarker={(m) => onSelectMarkerId(m.id)}
                  />
                }
              >
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center text-sm text-jade-300">
                      Đang dựng địa hình Bình Định 3D...
                    </div>
                  }
                >
                  <BinhDinhMapCanvas
                    markers={visibleMarkers}
                    selectedMarker={selectedMarker}
                    onSelectMarker={(m) => onSelectMarkerId(m.id)}
                    zoomStep={zoomStep}
                    resetSignal={resetSignal}
                    tier={graphicsTier}
                  />
                </Suspense>
              </ThreeErrorBoundary>
            ) : (
              <Fallback2DMap
                markers={visibleMarkers}
                selectedMarker={selectedMarker}
                onSelectMarker={(m) => onSelectMarkerId(m.id)}
              />
            )}
          </div>

          {/* Selected Marker Detail Panel & Quick Pin Selector */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="glass-panel overflow-hidden rounded-3xl shadow-cinematic">
              <div className="relative h-48 overflow-hidden">
                <img
                  key={selectedMarker.id}
                  src={selectedMarker.image}
                  alt={selectedMarker.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/30 to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-sun-400 px-3 py-1 text-[11px] font-bold text-ocean-950">
                  {selectedMarker.category}
                </span>
                <span className="absolute right-3 bottom-3 rounded-full border border-white/15 bg-ocean-950/80 px-2.5 py-1 font-mono text-[10px] text-jade-300">
                  {selectedMarker.coordinates.lat.toFixed(4)}°N,{' '}
                  {selectedMarker.coordinates.lon.toFixed(4)}°E
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-display text-2xl font-bold text-white">
                  {selectedMarker.name}
                </h3>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-jade-300">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{selectedMarker.location}</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-pearl/80 sm:text-sm">
                  {selectedMarker.shortDesc}
                </p>
                <div className="mt-4 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-sun-200">
                  <Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-sun-300" />
                  {selectedMarker.distanceFromCenter}
                </div>
              </div>
            </div>

            {/* Marker Quick List */}
            <div className="glass-panel flex-1 rounded-3xl p-4">
              <div className="mb-3 text-xs font-bold uppercase tracking-wider text-pearl/60">
                Chọn nhanh tọa độ ({visibleMarkers.length})
              </div>
              <div className="grid max-h-[210px] gap-1.5 overflow-y-auto pr-1">
                {visibleMarkers.map((m) => {
                  const isActive = selectedMarker.id === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onSelectMarkerId(m.id)}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                        isActive
                          ? 'bg-sun-400 font-bold text-ocean-950'
                          : 'bg-white/5 text-pearl/85 hover:bg-white/10'
                      }`}
                    >
                      <span>{m.name}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? 'text-ocean-950/80' : 'text-jade-300'
                        }`}
                      >
                        {m.coordinates.lat.toFixed(2)}°N
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
