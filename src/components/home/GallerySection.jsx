import { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { IMAGES } from '../../assets/images/images';
import { SectionTitle } from '../ui/SectionTitle';
import { Reveal } from '../ui/Reveal';
import { Modal } from '../ui/Modal';
import { LazyImage } from '../ui/LazyImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const items = IMAGES.gallery;

  const closeModal = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);
  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionTitle
            eyebrow="The Facility"
            title="INSIDE THE"
            highlight="IRONFORGE FLOOR"
            subtitle="Click any frame to inspect the equipment, lighting, and training zones in full resolution."
          />
          <p className="text-xs uppercase tracking-[0.2em] text-[#9A9AA3]">
            {items.length} Zones • Keyboard Lightbox
          </p>
        </div>

        {/* Responsive Masonry-like Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, idx) => {
            const isTall = idx === 0 || idx === 3 || idx === 6;
            return (
              <Reveal
                key={item.id}
                delay={idx * 0.04}
                className={isTall ? 'sm:row-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121214] text-left cursor-pointer ${
                    isTall ? 'h-full min-h-[340px]' : 'aspect-[4/3]'
                  }`}
                  aria-label={`View ${item.title} in lightbox`}
                >
                  <LazyImage
                    src={item.url}
                    alt={item.alt}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="h-4 w-4 text-[#C6FF00]" />
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6FF00]">
                      {item.category}
                    </span>
                    <h3 className="font-display text-2xl tracking-wide text-[#F5F5F5]">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Modal
        isOpen={selectedIndex !== null}
        onClose={closeModal}
        title={activeItem?.title}
        maxWidth="max-w-5xl"
      >
        {activeItem && (
          <div className="relative bg-[#0A0A0B]">
            <img
              src={activeItem.url}
              alt={activeItem.alt}
              className="max-h-[75vh] w-full object-contain bg-black"
            />
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-t border-white/10 bg-[#121214]">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C6FF00]">
                  {activeItem.category}
                </span>
                <h4 className="font-display text-2xl text-[#F5F5F5]">{activeItem.title}</h4>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#9A9AA3] mr-2">
                  {selectedIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1A1A1E] text-[#F5F5F5] hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1A1A1E] text-[#F5F5F5] hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
