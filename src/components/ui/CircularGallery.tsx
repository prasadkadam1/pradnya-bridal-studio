import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { hasPortfolioImage } from '../../utils/portfolioImages';

type GalleryItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
};

type CircularGalleryProps = { items: GalleryItem[] };

/** A compact, interactive 3D carousel inspired by React Bits Circular Gallery. */
const CircularGallery: React.FC<CircularGalleryProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  if (!items.length) return null;

  const move = (direction: number) => {
    setActiveIndex((current) => (current + direction + items.length) % items.length);
  };

  return (
    <div className="relative mx-auto max-w-5xl" aria-label="Makeup looks gallery">
      <div className="relative h-[390px] sm:h-[470px] [perspective:1200px]" role="group" aria-roledescription="carousel">
        {items.map((item, index) => {
          let offset = index - activeIndex;
          if (offset > items.length / 2) offset -= items.length;
          if (offset < -items.length / 2) offset += items.length;
          const visible = Math.abs(offset) <= 1;

          return (
            <button
              key={item.id}
              type="button"
              aria-label={`${item.title}${offset === 0 ? ', current slide' : ''}`}
              aria-current={offset === 0 ? 'true' : undefined}
              onClick={() => setActiveIndex(index)}
              className={`absolute left-1/2 top-1/2 h-[330px] w-[220px] sm:h-[400px] sm:w-[280px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-t-full border-2 border-brand-gold/40 bg-brand-green-dark shadow-2xl transition-all duration-500 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold ${visible ? 'pointer-events-auto' : 'pointer-events-none'}`}
              style={{ transform: `translate(-50%, -50%) translateX(${offset * 62}%) rotateY(${offset * -18}deg) scale(${offset === 0 ? 1 : 0.78})`, opacity: visible ? (offset === 0 ? 1 : 0.58) : 0, zIndex: 10 - Math.abs(offset) }}
              tabIndex={visible ? 0 : -1}
            >
              {hasPortfolioImage(item.imageUrl) ? (
                <img src={item.imageUrl} alt={item.title} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              ) : <span className="flex h-full items-center justify-center text-xs uppercase tracking-widest text-brand-gold">Image coming soon</span>}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-green-dark via-brand-green-dark/80 to-transparent px-5 pb-6 pt-16 text-left">
                <span className="block text-[9px] font-bold uppercase tracking-widest text-brand-gold-champagne">{item.category.replace('-', ' ')}</span>
                <span className="mt-1 block font-serif text-lg font-bold text-brand-ivory">{item.title}</span>
                <span className="mt-1 line-clamp-2 block text-xs text-brand-ivory/80">{item.description}</span>
              </span>
            </button>
          );
        })}
      </div>

      {items.length > 1 && <div className="mt-4 flex items-center justify-center gap-5">
        <button type="button" onClick={() => move(-1)} aria-label="Previous makeup look" className="rounded-full border border-brand-gold/40 p-2 text-brand-green-dark transition hover:bg-brand-gold/15"><ChevronLeft className="h-5 w-5" /></button>
        <span className="font-sans text-xs tracking-widest text-brand-charcoal" aria-live="polite">{activeIndex + 1} / {items.length}</span>
        <button type="button" onClick={() => move(1)} aria-label="Next makeup look" className="rounded-full border border-brand-gold/40 p-2 text-brand-green-dark transition hover:bg-brand-gold/15"><ChevronRight className="h-5 w-5" /></button>
      </div>}
    </div>
  );
};

export default CircularGallery;
