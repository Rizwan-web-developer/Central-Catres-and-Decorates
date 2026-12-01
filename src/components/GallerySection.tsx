import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Maximize2,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
  VIDEO_REELS,
  VideoReel,
  getWhatsAppUrl,
} from "../data/business";
import { ResilientImage } from "./ResilientImage";

function formatTime(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Video reel player state
  const [activeReel, setActiveReel] = useState<VideoReel>(VIDEO_REELS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.5>(1);
  const [isMuted, setIsMuted] = useState(true);

  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImagesRef = useRef<Record<string, HTMLImageElement>>({});
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const handlePrevLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNextLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") handlePrevLightbox();
      if (e.key === "ArrowRight") handleNextLightbox();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, handlePrevLightbox, handleNextLightbox]);

  // Preload reel scene images for crisp canvas playback
  useEffect(() => {
    activeReel.scenes.forEach((scene) => {
      if (!loadedImagesRef.current[scene.image]) {
        const img = new Image();
        img.referrerPolicy = "no-referrer";
        img.src = scene.image;
        loadedImagesRef.current[scene.image] = img;
      }
    });
  }, [activeReel]);

  // Subtle optional ambient chord when unmuted & playing
  useEffect(() => {
    if (!isPlaying || isMuted) {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(
          0,
          audioCtxRef.current.currentTime,
          0.12
        );
      }
      return;
    }

    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtxRef.current) {
        const ctx = new AudioContextClass();
        const masterGain = ctx.createGain();
        masterGain.gain.value = 0;
        masterGain.connect(ctx.destination);

        // Warm low-volume harmonic chord (C4 - E4 - G4 - B4)
        [261.63, 329.63, 392.0, 493.88].forEach((freq) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;
          oscGain.gain.value = 0.018;
          osc.connect(oscGain);
          oscGain.connect(masterGain);
          osc.start();
        });

        audioCtxRef.current = ctx;
        gainNodeRef.current = masterGain;
      }

      if (audioCtxRef.current.state === "suspended") {
        void audioCtxRef.current.resume();
      }
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(
          0.55,
          audioCtxRef.current.currentTime,
          0.2
        );
      }
    } catch {
      // Ignore Web Audio restrictions in headless environments
    }
  }, [isPlaying, isMuted]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    let lastTick = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const dt = ((now - lastTick) / 1000) * playbackRate;
      lastTick = now;
      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= activeReel.durationSeconds) {
          setIsPlaying(false);
          return activeReel.durationSeconds;
        }
        return next;
      });
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, playbackRate, activeReel.durationSeconds]);

  // Draw current frame to video canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sceneCount = activeReel.scenes.length;
    const sceneDuration = activeReel.durationSeconds / sceneCount;
    const rawIndex = Math.min(
      sceneCount - 1,
      Math.floor(currentTime / sceneDuration)
    );
    const sceneProgress = Math.min(
      1,
      Math.max(0, (currentTime - rawIndex * sceneDuration) / sceneDuration)
    );

    const scene = activeReel.scenes[rawIndex];
    const nextScene = activeReel.scenes[Math.min(sceneCount - 1, rawIndex + 1)];

    const drawSceneFrame = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#1A1715";
      ctx.fillRect(0, 0, w, h);

      const drawCover = (
        img: HTMLImageElement | undefined,
        zoom: number,
        alpha: number
      ) => {
        if (!img || !img.complete || img.naturalWidth === 0) return;
        ctx.save();
        ctx.globalAlpha = alpha;
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const canvasAspect = w / h;
        let drawW = w;
        let drawH = h;
        if (imgAspect > canvasAspect) {
          drawH = h * zoom;
          drawW = drawH * imgAspect;
        } else {
          drawW = w * zoom;
          drawH = drawW / imgAspect;
        }
        const dx = (w - drawW) / 2;
        const dy = (h - drawH) / 2;
        ctx.drawImage(img, dx, dy, drawW, drawH);
        ctx.restore();
      };

      const baseImg = loadedImagesRef.current[scene.image];
      const zoomFactor = 1 + sceneProgress * 0.08;
      drawCover(baseImg, zoomFactor, 1);

      // Smooth crossfade at end of each scene
      if (sceneProgress > 0.82 && rawIndex < sceneCount - 1) {
        const blend = (sceneProgress - 0.82) / 0.18;
        const nextImg = loadedImagesRef.current[nextScene.image];
        drawCover(nextImg, 1, blend);
      }

      // Editorial bottom gradient scrim
      const grad = ctx.createLinearGradient(0, h * 0.42, 0, h);
      grad.addColorStop(0, "rgba(26, 23, 21, 0)");
      grad.addColorStop(1, "rgba(26, 23, 21, 0.88)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Scene caption overlay
      ctx.fillStyle = "#C59B43";
      ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(activeReel.category.toUpperCase(), 44, h - 98);

      ctx.fillStyle = "#FAF7F2";
      ctx.font = '600 40px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(scene.caption, 44, h - 54);

      ctx.fillStyle = "#EFE8DC";
      ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(scene.subcaption, 44, h - 24);
    };

    drawSceneFrame();
    const img = loadedImagesRef.current[scene.image];
    if (img && !img.complete) {
      img.onload = drawSceneFrame;
    }
  }, [activeReel, currentTime]);

  const handleSelectReel = (reel: VideoReel, autoPlay = true) => {
    setActiveReel(reel);
    setCurrentTime(0);
    setIsPlaying(autoPlay);
  };

  const handleTogglePlay = () => {
    if (currentTime >= activeReel.durationSeconds) {
      setCurrentTime(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleFullscreen = () => {
    const el = playerContainerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (el.requestFullscreen) {
      void el.requestFullscreen();
    }
  };

  const aspectClasses: Record<GalleryItem["aspect"], string> = {
    landscape: "aspect-[4/3]",
    portrait: "aspect-[3/4]",
    square: "aspect-square",
  };

  return (
    <section
      id="gallery"
      className="border-t border-[#E4DACB] bg-[#FAF7F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8E681E] uppercase">
              Gallery · Our Events
            </p>
            <h2 className="font-display balance-text mt-3 text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#1A1715]">
              Celebrations, Floral Stages &amp; Culinary Presentations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4F4740]">
            Explore our signature setups across weddings, birthdays,
            engagements, anniversaries, live BBQ catering, and corporate galas.
            Click any photograph for a full-screen preview.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by event category"
          className="mt-9 flex flex-wrap items-center gap-2 border-b border-[#E4DACB] pb-4"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2F] ${
                  isSelected
                    ? "bg-[#6B1D2F] text-[#FAF7F2]"
                    : "bg-[#F2EAE0] text-[#2B2522] hover:bg-[#E7DCCB]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry-Style Gallery */}
        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <figure
              key={item.id}
              className="break-inside-avoid overflow-hidden rounded-xl border border-[#E4DACB] bg-white"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} in lightbox`}
                className="group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2F]"
              >
                <div className={`w-full overflow-hidden ${aspectClasses[item.aspect]}`}>
                  <ResilientImage
                    src={item.image}
                    alt={`${item.title} — ${item.category} by Central Caterers & Decor'e`}
                    objectPosition={item.objectPosition}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    fallbackTitle={item.title}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#1A1715]/55 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#1A1715]/85 px-3 py-1.5 text-xs font-medium text-[#FAF7F2]">
                    <Expand className="h-3.5 w-3.5 text-[#C59B43]" />
                    Preview
                  </span>
                </div>
              </button>

              <figcaption className="p-5">
                <p className="text-xs font-medium text-[#8E681E]">
                  {item.category}
                </p>
                <h3 className="font-display mt-1 text-xl font-semibold text-[#1A1715]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4F4740]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Video Gallery — Event Highlights & Catering Reels */}
        <div className="mt-20 border-t border-[#E4DACB] pt-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8E681E] uppercase">
              Video Showcase
            </p>
            <h3 className="font-display balance-text mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#1A1715]">
              Event Highlights &amp; Culinary Preparation Reels
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4F4740]">
              Watch curated highlights from our ballroom receptions, live
              charcoal BBQ counters, and marquee event productions.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Active Video Player */}
            <div className="lg:col-span-8">
              <div
                ref={playerContainerRef}
                className="overflow-hidden rounded-xl border border-[#3A322D] bg-[#1A1715] text-[#FAF7F2]"
              >
                <div className="relative aspect-video w-full bg-[#1A1715]">
                  <canvas
                    ref={canvasRef}
                    width={1280}
                    height={720}
                    onClick={handleTogglePlay}
                    className="h-full w-full cursor-pointer object-cover"
                    aria-label={`Interactive video player for ${activeReel.title}`}
                  />

                  {/* Center Play Overlay when paused */}
                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={`Play ${activeReel.title}`}
                      className="absolute inset-0 flex items-center justify-center bg-[#1A1715]/25 transition-colors hover:bg-[#1A1715]/15 focus-visible:outline-2 focus-visible:outline-[#C59B43]"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C59B43]/70 bg-[#6B1D2F]/95 text-[#FAF7F2] shadow-lg transition-transform duration-200 hover:scale-105">
                        <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                      </span>
                    </button>
                  )}
                </div>

                {/* Functional Playback Controls Bar */}
                <div className="border-t border-[#FAF7F2]/12 bg-[#1A1715] px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-3">
                    <label htmlFor="video-timeline" className="sr-only">
                      Seek video timeline
                    </label>
                    <input
                      id="video-timeline"
                      type="range"
                      min={0}
                      max={activeReel.durationSeconds}
                      step={0.1}
                      value={currentTime}
                      onChange={(e) => {
                        setCurrentTime(parseFloat(e.target.value));
                      }}
                      className="h-1.5 w-full cursor-pointer accent-[#C59B43]"
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        aria-label={isPlaying ? "Pause video" : "Play video"}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#2B2522] text-[#FAF7F2] transition-colors hover:bg-[#6B1D2F] focus-visible:outline-2 focus-visible:outline-[#C59B43]"
                      >
                        {isPlaying ? (
                          <Pause className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Play className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setCurrentTime(0);
                          setIsPlaying(true);
                        }}
                        aria-label="Restart video"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#2B2522] text-[#FAF7F2] transition-colors hover:bg-[#3B332F] focus-visible:outline-2 focus-visible:outline-[#C59B43]"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsMuted((m) => !m)}
                        aria-label={isMuted ? "Unmute ambient audio" : "Mute ambient audio"}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#2B2522] text-[#FAF7F2] transition-colors hover:bg-[#3B332F] focus-visible:outline-2 focus-visible:outline-[#C59B43]"
                      >
                        {isMuted ? (
                          <VolumeX className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-4 w-4 text-[#C59B43]" aria-hidden="true" />
                        )}
                      </button>

                      <span className="ml-1 text-xs font-medium text-[#D8CFC2] tabular-nums">
                        {formatTime(currentTime)} / {activeReel.durationLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setPlaybackRate((r) => (r === 1 ? 1.5 : 1))
                        }
                        aria-label="Toggle playback speed"
                        className="inline-flex h-10 items-center justify-center rounded-md bg-[#2B2522] px-3 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#3B332F] tabular-nums focus-visible:outline-2 focus-visible:outline-[#C59B43]"
                      >
                        {playbackRate}x
                      </button>

                      <button
                        type="button"
                        onClick={handleFullscreen}
                        aria-label="Toggle fullscreen player"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#2B2522] text-[#FAF7F2] transition-colors hover:bg-[#3B332F] focus-visible:outline-2 focus-visible:outline-[#C59B43]"
                      >
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <a
                        href={getWhatsAppUrl(activeReel.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#C59B43] px-3.5 text-xs font-semibold text-[#1A1715] transition-colors hover:bg-[#D7B05B] whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Book Similar</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Reel Playlist Cards */}
            <div className="flex flex-col gap-4 lg:col-span-4">
              {VIDEO_REELS.map((reel) => {
                const isSelected = activeReel.id === reel.id;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => handleSelectReel(reel, true)}
                    className={`flex flex-col gap-3 rounded-xl border p-3.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2F] ${
                      isSelected
                        ? "border-[#6B1D2F] bg-[#F2EAE0]"
                        : "border-[#E4DACB] bg-white hover:border-[#C59B43]"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-[#1A1715]">
                        <ResilientImage
                          src={reel.thumbnail}
                          alt={reel.title}
                          className="h-full w-full object-cover"
                          fallbackTitle={reel.title}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center bg-[#1A1715]/35"
                        >
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6B1D2F]/90 text-[#FAF7F2]">
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                          </span>
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#8E681E]">
                          <span className="truncate font-medium">
                            {reel.category}
                          </span>
                          <span className="shrink-0 tabular-nums">
                            {reel.durationLabel}
                          </span>
                        </div>
                        <h4 className="font-display mt-1 text-lg font-semibold leading-snug text-[#1A1715]">
                          {reel.title}
                        </h4>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4F4740]">
                          {reel.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1715]/92 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-[#FAF7F2]/15 bg-[#1A1715] text-[#FAF7F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#FAF7F2]/12 px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs text-[#C59B43]">
                  {activeLightboxItem.category} ·{" "}
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </p>
                <h3 className="font-display truncate text-xl font-semibold text-[#FAF7F2]">
                  {activeLightboxItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#FAF7F2]/20 text-[#FAF7F2] transition-colors hover:bg-[#6B1D2F]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex max-h-[68vh] items-center justify-center bg-[#110F0E]">
              <ResilientImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                objectPosition={activeLightboxItem.objectPosition}
                className="max-h-[68vh] w-full object-contain"
                fallbackTitle={activeLightboxItem.title}
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevLightbox}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#1A1715]/80 text-[#FAF7F2] transition-colors hover:bg-[#6B1D2F]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextLightbox}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#1A1715]/80 text-[#FAF7F2] transition-colors hover:bg-[#6B1D2F]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-4 border-t border-[#FAF7F2]/12 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#D8CFC2]">
                {activeLightboxItem.caption}
              </p>
              <a
                href={getWhatsAppUrl(activeLightboxItem.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#C59B43] px-5 py-2 text-xs sm:text-sm font-semibold text-[#1A1715] transition-colors hover:bg-[#D7B05B] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire About This Setup</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
