import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

type Category = "All" | "Haircut" | "Beard" | "Wash+Cut";

interface GalleryPhoto {
  id: string;
  seed: number;
  category: Exclude<Category, "All">;
  label: string;
  height: number;
}

const PHOTOS: GalleryPhoto[] = [
  {
    id: "p1",
    seed: 1012,
    category: "Haircut",
    label: "Clean Fade",
    height: 380,
  },
  {
    id: "p2",
    seed: 1025,
    category: "Beard",
    label: "Sharp Lineup",
    height: 320,
  },
  {
    id: "p3",
    seed: 1035,
    category: "Wash+Cut",
    label: "Full Service",
    height: 360,
  },
  {
    id: "p4",
    seed: 1042,
    category: "Haircut",
    label: "Textured Crop",
    height: 300,
  },
  {
    id: "p5",
    seed: 1055,
    category: "Beard",
    label: "Full Beard Trim",
    height: 400,
  },
  {
    id: "p6",
    seed: 1063,
    category: "Wash+Cut",
    label: "Premium Wash",
    height: 340,
  },
  {
    id: "p7",
    seed: 1074,
    category: "Haircut",
    label: "Classic Taper",
    height: 360,
  },
  {
    id: "p8",
    seed: 1088,
    category: "Beard",
    label: "Sculpted Beard",
    height: 310,
  },
  {
    id: "p9",
    seed: 1095,
    category: "Wash+Cut",
    label: "Luxury Ritual",
    height: 390,
  },
  {
    id: "p10",
    seed: 1103,
    category: "Haircut",
    label: "Skin Fade",
    height: 330,
  },
  {
    id: "p11",
    seed: 1118,
    category: "Beard",
    label: "Beard & Mustache",
    height: 370,
  },
  {
    id: "p12",
    seed: 1126,
    category: "Wash+Cut",
    label: "Signature Cut",
    height: 350,
  },
];

const CATEGORIES: Category[] = ["All", "Haircut", "Beard", "Wash+Cut"];

const BADGE_CLASS: Record<Exclude<Category, "All">, string> = {
  Haircut: "border-accent/50 text-accent bg-accent/15",
  Beard: "border-border text-secondary-foreground bg-secondary/60",
  "Wash+Cut": "border-muted-foreground/30 text-muted-foreground bg-muted/50",
};

function photoUrl(seed: number, w: number, h: number) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

export default function Gallery() {
  const [active, setActive] = useState<Category>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    active === "All" ? PHOTOS : PHOTOS.filter((p) => p.category === active);

  const openAt = (i: number) => setLightboxIdx(i);
  const close = useCallback(() => setLightboxIdx(null), []);

  const prev = useCallback(() => {
    setLightboxIdx((i) =>
      i === null ? null : (i - 1 + filtered.length) % filtered.length,
    );
  }, [filtered.length]);

  const next = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxIdx, prev, next, close]);

  useEffect(() => {
    document.body.style.overflow = lightboxIdx !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIdx]);

  const current = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  // Split into 3 masonry columns
  const cols: [string, GalleryPhoto[]][] = [
    ["col-0", filtered.filter((_, i) => i % 3 === 0)],
    ["col-1", filtered.filter((_, i) => i % 3 === 1)],
    ["col-2", filtered.filter((_, i) => i % 3 === 2)],
  ];

  return (
    <section className="min-h-screen bg-background pb-24">
      {/* ── Page header ── */}
      <div className="bg-card border-b border-border/60 py-16 text-center">
        <motion.p
          className="text-accent font-body text-xs tracking-[0.3em] uppercase mb-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          Our Work
        </motion.p>
        <motion.h1
          className="font-display text-5xl md:text-6xl text-foreground mb-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.07 }}
        >
          The Gallery
        </motion.h1>
        <motion.p
          className="text-muted-foreground text-lg max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          Precision cuts. Sharp fades. Sculpted beards. Every look crafted with
          intention.
        </motion.p>
        <motion.div
          className="mx-auto mt-5 w-14 h-px bg-accent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.22 }}
        />
      </div>

      {/* ── Filter tabs ── */}
      <div className="flex flex-wrap justify-center gap-2 pt-10 px-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setActive(cat);
              setLightboxIdx(null);
            }}
            data-ocid={`filter-tab-${cat.toLowerCase().replace("+", "-")}`}
            className={[
              "px-5 py-2 rounded-sm font-body text-sm tracking-wide border transition-smooth",
              active === cat
                ? "border-accent text-accent bg-accent/10"
                : "border-border text-muted-foreground hover:border-accent/40 hover:text-foreground bg-transparent",
            ].join(" ")}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Masonry grid ── */}
      <div className="max-w-6xl mx-auto px-4 pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {cols.map(([colKey, col]) => (
              <div key={colKey} className="flex flex-col gap-4">
                {col.map((photo, itemIdx) => {
                  const globalIdx = filtered.findIndex(
                    (p) => p.id === photo.id,
                  );
                  return (
                    <motion.button
                      key={photo.id}
                      type="button"
                      onClick={() => openAt(globalIdx)}
                      data-ocid={`gallery-photo-${photo.id}`}
                      className="group relative overflow-hidden rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.38, delay: itemIdx * 0.07 }}
                      whileHover={{ scale: 1.015 }}
                    >
                      <img
                        src={photoUrl(photo.seed, 600, photo.height)}
                        alt={photo.label}
                        className="w-full object-cover transition-smooth group-hover:brightness-[0.65]"
                        loading="lazy"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none">
                        <span className="font-display text-xl text-foreground drop-shadow leading-tight mb-1.5">
                          {photo.label}
                        </span>
                        <Badge
                          variant="outline"
                          className={`self-start text-[10px] ${BADGE_CLASS[photo.category]}`}
                        >
                          {photo.category}
                        </Badge>
                      </div>
                      {/* Gold border on hover */}
                      <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent/70 rounded-sm transition-smooth pointer-events-none" />
                    </motion.button>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxIdx !== null && current && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
            data-ocid="lightbox-overlay"
          >
            <motion.div
              className="relative max-w-2xl w-full flex flex-col items-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.26, ease: [0.4, 0, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image container */}
              <div className="relative w-full rounded-sm overflow-hidden border border-accent/40 shadow-premium">
                <img
                  src={photoUrl(current.seed, 900, 1100)}
                  alt={current.label}
                  className="w-full max-h-[72vh] object-contain bg-card"
                />
                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <Badge
                    variant="outline"
                    className={`text-xs ${BADGE_CLASS[current.category]}`}
                  >
                    {current.category}
                  </Badge>
                </div>
                {/* Close */}
                <button
                  type="button"
                  onClick={close}
                  data-ocid="lightbox-close"
                  aria-label="Close lightbox"
                  className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-black/60 hover:bg-accent/80 text-foreground rounded-sm transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Caption + counter */}
              <div className="mt-3 flex items-center gap-3">
                <span className="font-display text-2xl text-foreground">
                  {current.label}
                </span>
                <span className="text-muted-foreground font-body text-sm">
                  {lightboxIdx + 1} / {filtered.length}
                </span>
              </div>

              {/* Navigation arrows */}
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={prev}
                  data-ocid="lightbox-prev"
                  aria-label="Previous photo"
                  className="w-11 h-11 flex items-center justify-center border border-border hover:border-accent text-muted-foreground hover:text-accent rounded-sm transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  data-ocid="lightbox-next"
                  aria-label="Next photo"
                  className="w-11 h-11 flex items-center justify-center border border-border hover:border-accent text-muted-foreground hover:text-accent rounded-sm transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
