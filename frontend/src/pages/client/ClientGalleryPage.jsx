import { useMemo, useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { HeroBanner } from '../../components/HeroBanner';
import { FloatingSectionNav } from '../../components/FloatingSectionNav';
import { PhotoMasonry } from '../../components/PhotoMasonry';

export default function ClientGalleryPage({ payload }) {
  const [activeSection, setActiveSection] = useState('All Photos');
  const [index, setIndex] = useState(-1);

  const sections = useMemo(() => ['All Photos', ...new Set(payload.photos.map((p) => p.section))], [payload]);
  const filtered = activeSection === 'All Photos' ? payload.photos : payload.photos.filter((p) => p.section === activeSection);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <HeroBanner title={payload.client?.coupleName || payload.client?.name || 'Wedding Album'} subtitle="Cinematic moments captured with love" />
      <div className="mt-4">
        <FloatingSectionNav sections={sections} active={activeSection} onChange={setActiveSection} />
      </div>
      <PhotoMasonry photos={filtered} onOpen={setIndex} />
      <Lightbox open={index >= 0} close={() => setIndex(-1)} index={index} slides={filtered.map((photo) => ({ src: photo.imageUrl }))} />
    </div>
  );
}
