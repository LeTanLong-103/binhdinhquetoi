import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/common/Navbar';
import HeroSection from './components/sections/HeroSection';
import LandmarksSection from './components/sections/LandmarksSection';
import CultureHistorySection from './components/sections/CultureHistorySection';
import CuisineSection from './components/sections/CuisineSection';
import PeopleSection from './components/sections/PeopleSection';
import Map3DSection from './components/sections/Map3DSection';
import GallerySection from './components/sections/GallerySection';
import Footer from './components/sections/Footer';
import { detectGraphicsCapability } from './utils/performance';

export default function App() {
  const [graphicsInfo, setGraphicsInfo] = useState({
    supportsWebGL: true,
    tier: 'high',
    prefersReducedMotion: false,
  });
  const [is3DEnabled, setIs3DEnabled] = useState(true);
  const [selectedMarkerId, setSelectedMarkerId] = useState('ky-co');

  useEffect(() => {
    const cap = detectGraphicsCapability();
    setGraphicsInfo(cap);
    if (!cap.supportsWebGL || cap.tier === 'low') {
      setIs3DEnabled(false);
    }
  }, []);

  const handleExploreClick = () => {
    document.querySelector('#landmarks')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLocateOnMap = (landmarkId) => {
    setSelectedMarkerId(landmarkId);
    document.querySelector('#map-3d')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion={is3DEnabled ? 'user' : 'always'}>
      <div className="min-h-screen bg-ocean-950 text-pearl">
        <Navbar
          is3DEnabled={is3DEnabled}
          onToggle3D={() => setIs3DEnabled((prev) => !prev)}
          graphicsTier={graphicsInfo.tier}
        />

        <main>
          <HeroSection
            is3DEnabled={is3DEnabled}
            graphicsTier={graphicsInfo.tier}
            onExploreClick={handleExploreClick}
          />
          <LandmarksSection
            is3DEnabled={is3DEnabled}
            onLocateOnMap={handleLocateOnMap}
          />
          <CultureHistorySection is3DEnabled={is3DEnabled} />
          <CuisineSection is3DEnabled={is3DEnabled} />
          <PeopleSection />
          <Map3DSection
            is3DEnabled={is3DEnabled}
            graphicsTier={graphicsInfo.tier}
            selectedMarkerId={selectedMarkerId}
            onSelectMarkerId={setSelectedMarkerId}
          />
          <GallerySection is3DEnabled={is3DEnabled} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
