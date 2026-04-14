import { r as reactExports, j as jsxRuntimeExports } from "./index-CmNAkEvB.js";
import { B as Badge, X } from "./badge-CXJqpIwo.js";
import { m as motion } from "./proxy-BAavTr7x.js";
import { A as AnimatePresence } from "./index-ChbXS2Kw.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-CFtiT_4j.js";
const PHOTOS = [
  {
    id: "p1",
    seed: 1012,
    category: "Haircut",
    label: "Clean Fade",
    height: 380
  },
  {
    id: "p2",
    seed: 1025,
    category: "Beard",
    label: "Sharp Lineup",
    height: 320
  },
  {
    id: "p3",
    seed: 1035,
    category: "Wash+Cut",
    label: "Full Service",
    height: 360
  },
  {
    id: "p4",
    seed: 1042,
    category: "Haircut",
    label: "Textured Crop",
    height: 300
  },
  {
    id: "p5",
    seed: 1055,
    category: "Beard",
    label: "Full Beard Trim",
    height: 400
  },
  {
    id: "p6",
    seed: 1063,
    category: "Wash+Cut",
    label: "Premium Wash",
    height: 340
  },
  {
    id: "p7",
    seed: 1074,
    category: "Haircut",
    label: "Classic Taper",
    height: 360
  },
  {
    id: "p8",
    seed: 1088,
    category: "Beard",
    label: "Sculpted Beard",
    height: 310
  },
  {
    id: "p9",
    seed: 1095,
    category: "Wash+Cut",
    label: "Luxury Ritual",
    height: 390
  },
  {
    id: "p10",
    seed: 1103,
    category: "Haircut",
    label: "Skin Fade",
    height: 330
  },
  {
    id: "p11",
    seed: 1118,
    category: "Beard",
    label: "Beard & Mustache",
    height: 370
  },
  {
    id: "p12",
    seed: 1126,
    category: "Wash+Cut",
    label: "Signature Cut",
    height: 350
  }
];
const CATEGORIES = ["All", "Haircut", "Beard", "Wash+Cut"];
const BADGE_CLASS = {
  Haircut: "border-accent/50 text-accent bg-accent/15",
  Beard: "border-border text-secondary-foreground bg-secondary/60",
  "Wash+Cut": "border-muted-foreground/30 text-muted-foreground bg-muted/50"
};
function photoUrl(seed, w, h) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}
function Gallery() {
  const [active, setActive] = reactExports.useState("All");
  const [lightboxIdx, setLightboxIdx] = reactExports.useState(null);
  const filtered = active === "All" ? PHOTOS : PHOTOS.filter((p) => p.category === active);
  const openAt = (i) => setLightboxIdx(i);
  const close = reactExports.useCallback(() => setLightboxIdx(null), []);
  const prev = reactExports.useCallback(() => {
    setLightboxIdx(
      (i) => i === null ? null : (i - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);
  const next = reactExports.useCallback(() => {
    setLightboxIdx((i) => i === null ? null : (i + 1) % filtered.length);
  }, [filtered.length]);
  reactExports.useEffect(() => {
    if (lightboxIdx === null) return;
    const handler = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxIdx, prev, next, close]);
  reactExports.useEffect(() => {
    document.body.style.overflow = lightboxIdx !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIdx]);
  const current = lightboxIdx !== null ? filtered[lightboxIdx] : null;
  const cols = [
    ["col-0", filtered.filter((_, i) => i % 3 === 0)],
    ["col-1", filtered.filter((_, i) => i % 3 === 1)],
    ["col-2", filtered.filter((_, i) => i % 3 === 2)]
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "min-h-screen bg-background pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border/60 py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.p,
        {
          className: "text-accent font-body text-xs tracking-[0.3em] uppercase mb-3",
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45 },
          children: "Our Work"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.h1,
        {
          className: "font-display text-5xl md:text-6xl text-foreground mb-3",
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay: 0.07 },
          children: "The Gallery"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.p,
        {
          className: "text-muted-foreground text-lg max-w-md mx-auto",
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.5, delay: 0.15 },
          children: "Precision cuts. Sharp fades. Sculpted beards. Every look crafted with intention."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "mx-auto mt-5 w-14 h-px bg-accent",
          initial: { scaleX: 0 },
          animate: { scaleX: 1 },
          transition: { duration: 0.5, delay: 0.22 }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-2 pt-10 px-4", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => {
          setActive(cat);
          setLightboxIdx(null);
        },
        "data-ocid": `filter-tab-${cat.toLowerCase().replace("+", "-")}`,
        className: [
          "px-5 py-2 rounded-sm font-body text-sm tracking-wide border transition-smooth",
          active === cat ? "border-accent text-accent bg-accent/10" : "border-border text-muted-foreground hover:border-accent/40 hover:text-foreground bg-transparent"
        ].join(" "),
        children: cat
      },
      cat
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 pt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.25 },
        children: cols.map(([colKey, col]) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-4", children: col.map((photo, itemIdx) => {
          const globalIdx = filtered.findIndex(
            (p) => p.id === photo.id
          );
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              onClick: () => openAt(globalIdx),
              "data-ocid": `gallery-photo-${photo.id}`,
              className: "group relative overflow-hidden rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.38, delay: itemIdx * 0.07 },
              whileHover: { scale: 1.015 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: photoUrl(photo.seed, 600, photo.height),
                    alt: photo.label,
                    className: "w-full object-cover transition-smooth group-hover:brightness-[0.65]",
                    loading: "lazy"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl text-foreground drop-shadow leading-tight mb-1.5", children: photo.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: `self-start text-[10px] ${BADGE_CLASS[photo.category]}`,
                      children: photo.category
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 border-2 border-transparent group-hover:border-accent/70 rounded-sm transition-smooth pointer-events-none" })
              ]
            },
            photo.id
          );
        }) }, colKey))
      },
      active
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: lightboxIdx !== null && current && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.22 },
        onClick: close,
        "data-ocid": "lightbox-overlay",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative max-w-2xl w-full flex flex-col items-center",
            initial: { scale: 0.9, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            exit: { scale: 0.94, opacity: 0 },
            transition: { duration: 0.26, ease: [0.4, 0, 0.2, 1] },
            onClick: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full rounded-sm overflow-hidden border border-accent/40 shadow-premium", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: photoUrl(current.seed, 900, 1100),
                    alt: current.label,
                    className: "w-full max-h-[72vh] object-contain bg-card"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: `text-xs ${BADGE_CLASS[current.category]}`,
                    children: current.category
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: close,
                    "data-ocid": "lightbox-close",
                    "aria-label": "Close lightbox",
                    className: "absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-black/60 hover:bg-accent/80 text-foreground rounded-sm transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl text-foreground", children: current.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-body text-sm", children: [
                  lightboxIdx + 1,
                  " / ",
                  filtered.length
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: prev,
                    "data-ocid": "lightbox-prev",
                    "aria-label": "Previous photo",
                    className: "w-11 h-11 flex items-center justify-center border border-border hover:border-accent text-muted-foreground hover:text-accent rounded-sm transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 20 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: next,
                    "data-ocid": "lightbox-next",
                    "aria-label": "Next photo",
                    className: "w-11 h-11 flex items-center justify-center border border-border hover:border-accent text-muted-foreground hover:text-accent rounded-sm transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 20 })
                  }
                )
              ] })
            ]
          }
        )
      }
    ) })
  ] });
}
export {
  Gallery as default
};
