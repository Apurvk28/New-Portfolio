import React, { useEffect, useRef } from "react";

// Image component compatible with Next.js Image API for Vite / React environments
const Image = ({ src, alt = "Background", className = "", ...props }) => {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
};

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Card component with sticky parallax scroll stacking.
 * Desktop (md+) keeps the full-bleed horizontal card layout unchanged.
 * Mobile (<md) uses a tall vertical portrait card with media on top and info below.
 */
const Card = ({
  title,
  color = "#111111",
  textColor = "#ffffff",
  i = 0,
  src,
  link,
  onSelect,
  project,
  slotRef,
  cardRef,
  overlayRef,
}) => {
  const isLive = Boolean(link || project?.link);

  return (
    <div
      ref={slotRef}
      className="sticky top-[11vh] md:top-[16vh] w-full flex justify-center px-1 sm:px-2 md:px-0"
      style={{ zIndex: i + 1 }}
    >
      <div
        ref={cardRef}
        onClick={() => onSelect && onSelect(project || { title, src })}
        className="relative flex flex-col w-full max-w-[1160px] h-[44vh] min-h-[300px] sm:h-[52vh] sm:min-h-[360px] md:h-[60vh] md:min-h-[460px] md:max-h-[580px]
        rounded-[24px] md:rounded-[34px] overflow-hidden shadow-2xl border border-white/15 mx-auto
        cursor-pointer select-none will-change-transform origin-center"
        style={{
          backgroundColor: color,
        }}
      >
        {/* Static Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            className="w-full h-full object-cover object-center"
            src={src}
            alt={title || "Project Preview"}
          />
          {/* Vignette gradient overlay for bottom-left title contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        </div>

        {/* LIVE indicator badge - Top-right of card when live site exists */}
        {isLive && (
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-10 z-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-800/80 backdrop-blur-md border border-white/15 text-white text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase shadow-lg">
              <span className="relative flex h-3 w-3 items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/45 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 animate-pulse" />
              </span>
              <span>LIVE</span>
            </span>
          </div>
        )}

        {/* ONLY Project Name - Bottom-left of card with responsive font size */}
        <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-10 md:left-12 z-10">
          <span className="font-bold relative text-3xl sm:text-5xl md:text-7xl">
            <span
              className="relative z-10 font-tiemposHeadline font-black tracking-tight"
              style={{ color: textColor }}
            >
              {title}
            </span>
          </span>
        </div>

        {/* Progressive darkening overlay as subsequent cards stack on top */}
        <div
          ref={overlayRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-black will-change-[opacity]"
          style={{ opacity: 0 }}
        />
      </div>
    </div>
  );
};

/**
 * CardsParallax displays cards in a sticky vertical scroll stacking deck
 * with natural spacing so the next card peeks from below while scrolling.
 */
const CardsParallax = ({ items = [], onSelect }) => {
  const slotRefs = useRef([]);
  const cardRefs = useRef([]);
  const overlayRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      cardRefs.current.forEach((el) => {
        if (el) el.style.transform = "";
      });
      overlayRefs.current.forEach((el) => {
        if (el) el.style.opacity = "0";
      });
      return;
    }

    let rafId = 0;

    const updateStack = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const isMobile = window.innerWidth < 768;
      const stickyTop = vh * (isMobile ? 0.11 : 0.16);
      const yStep = isMobile ? 14 : 26;
      const scaleStep = isMobile ? 0.035 : 0.045;

      const count = items.length;
      const slotTops = new Array(count);
      const cardHeights = new Array(count);
      for (let idx = 0; idx < count; idx++) {
        const slot = slotRefs.current[idx];
        const card = cardRefs.current[idx];
        slotTops[idx] = slot ? slot.getBoundingClientRect().top : vh;
        cardHeights[idx] = card ? card.offsetHeight : vh * 0.6;
      }

      for (let i = 0; i < count; i++) {
        const card = cardRefs.current[i];
        const overlay = overlayRefs.current[i];
        if (!card) continue;

        const overlapStart = stickyTop + cardHeights[i];
        const travel = Math.max(1, overlapStart - stickyTop);

        let depth = 0;
        for (let j = i + 1; j < count; j++) {
          const progress = clamp01((overlapStart - slotTops[j]) / travel);
          depth += progress;
        }

        const scale = Math.max(0.78, 1 - depth * scaleStep);
        const translateY = -depth * yStep;
        const dimOpacity = Math.min(0.68, depth * 0.22);

        card.style.transform = `translate3d(0, ${translateY.toFixed(
          2
        )}px, 0) scale(${scale.toFixed(4)})`;

        if (overlay) {
          overlay.style.opacity = dimOpacity.toFixed(3);
        }
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateStack);
      }
    };

    updateStack();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [items.length]);

  return (
    <div className="relative flex flex-col gap-4 md:gap-[6vh] pb-8 md:pb-[14vh]">
      {items.map((project, i) => (
        <Card
          key={`p_${i}`}
          {...project}
          i={i}
          project={project}
          onSelect={onSelect}
          slotRef={(el) => {
            slotRefs.current[i] = el;
          }}
          cardRef={(el) => {
            cardRefs.current[i] = el;
          }}
          overlayRef={(el) => {
            overlayRefs.current[i] = el;
          }}
        />
      ))}
    </div>
  );
};

export { CardsParallax, Card, Image };
