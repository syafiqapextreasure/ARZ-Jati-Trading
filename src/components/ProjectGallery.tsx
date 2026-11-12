import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, Pause, Play } from 'lucide-react';

interface ProjectGalleryProps {
  images: string[];
  coverImage: string;
  title: string;
  onOpenLightbox: (images: string[], index: number, title: string) => void;
}

export function ProjectGallery({ images, coverImage, title, onOpenLightbox }: ProjectGalleryProps) {
  const [selected, setSelected] = useState(() => Math.max(0, images.indexOf(coverImage)));
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);
  const count = images.length;
  const rotating = count > 1 && playing && !hovering;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const respectPreference = () => {
      if (preference.matches) setPlaying(false);
    };
    respectPreference();
    preference.addEventListener('change', respectPreference);
    return () => preference.removeEventListener('change', respectPreference);
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setSelected(index => (index + 1) % count);
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, [count, rotating]);

  function selectImage(index: number) {
    setPlaying(false);
    setSelected((index + count) % count);
  }

  if (!count) return null;

  return (
    <section
      aria-label="Galeri projek"
      className="space-y-3"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovering(true); }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') setHovering(false); }}
      onFocusCapture={event => { if (event.target.matches(':focus-visible')) setPlaying(false); }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-neutral-900">
        <button
          type="button"
          className="relative block aspect-[16/10] w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          aria-label={`Buka imej ${selected + 1} daripada ${count} dalam saiz penuh`}
          onClick={() => {
            setPlaying(false);
            onOpenLightbox(images, selected, title);
          }}
        >
          <img src={images[selected]} alt={`${title} — imej ${selected + 1}`} decoding="async"
            className="h-full w-full object-contain" />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-lg border border-white/30 bg-black/80 px-3 py-2 text-sm text-white sm:bottom-5 sm:left-5">
            <Eye size={16} aria-hidden="true" /> Tekan untuk saiz penuh
          </span>
        </button>
        {count > 1 && (
          <>
            <button type="button" aria-label="Imej sebelumnya"
              className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/40 bg-black/80 text-white hover:bg-black sm:left-4"
              onClick={() => selectImage(selected - 1)}>
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Imej seterusnya"
              className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/40 bg-black/80 text-white hover:bg-black sm:right-4"
              onClick={() => selectImage(selected + 1)}>
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p aria-live={rotating ? 'off' : 'polite'} className="text-sm tabular-nums text-neutral-300">
              Imej {selected + 1} daripada {count}
            </p>
            <button type="button"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-white/20 px-3 text-sm font-semibold text-white hover:bg-white/10"
              onClick={() => setPlaying(value => !value)}>
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              {playing ? 'Jeda putaran automatik' : 'Mainkan putaran automatik'}
            </button>
          </div>
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3 lg:grid-cols-8">
            {images.map((image, index) => (
              <li key={`${image}-${index}`} className="min-w-0">
                <button type="button"
                  aria-label={`Pilih imej ${index + 1} daripada ${count}`}
                  aria-pressed={selected === index}
                  className="block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg border-2 border-white/20 bg-neutral-900 hover:border-white/60 aria-pressed:border-white aria-pressed:ring-1 aria-pressed:ring-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  onClick={() => selectImage(index)}>
                  <img src={image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
