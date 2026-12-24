import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectGalleryItem } from '../data/projects';

interface LightboxModalProps {
  items: ProjectGalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Project gallery viewer"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#181615]/96 p-4 sm:p-8 text-white backdrop-blur-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs tracking-[0.14em] tabular-nums text-[#B8B1A9]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white hover:bg-white hover:text-[#252321] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center py-4 sm:py-8">
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="absolute left-0 sm:left-4 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-black/30 text-white hover:bg-white hover:text-[#252321] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.img
              key={items[activeIndex].src}
              initial={{ opacity: 0.4, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={items[activeIndex].src}
              alt={items[activeIndex].caption}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] max-w-[85vw] object-contain"
            />

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-0 sm:right-4 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-black/30 text-white hover:bg-white hover:text-[#252321] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          <p className="mx-auto max-w-2xl text-center text-sm text-[#E8E4DD]">
            {items[activeIndex].caption}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
