"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const ownerSlides = [
  "/img1.jpeg",
  "/img2.jpeg",
  "/img3.jpeg",
  "/img4.jpeg",
  "/img5.jpeg",
  "/img6.jpeg",
].map((src) => ({ src, alt: "Owner receiving an achievement" }));

type Slide = { src: string; alt: string; caption?: string };
type Playback = { index: number; running: boolean; completed: boolean };

// Kept only in page memory: navigation preserves the sequence state, reload resets it.
const playbackByPage = new Map<string, Playback>();

export function OwnerAchievementSlideshow({
  pageKey,
  openingImage,
  frameClassName,
}: {
  pageKey: string;
  openingImage: { src: string; alt: string; caption?: string };
  frameClassName: string;
}) {
  const slides: Slide[] = [openingImage, ...ownerSlides];
  const [activeIndex, setActiveIndex] = useState(() => playbackByPage.get(pageKey)?.index ?? 0);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [running, setRunning] = useState(() => playbackByPage.get(pageKey)?.running ?? false);
  const [finished, setFinished] = useState(() => playbackByPage.get(pageKey)?.completed ?? false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => {
      setReducedMotion(media.matches);
      if (media.matches) {
        setRunning(false);
        const playback = playbackByPage.get(pageKey);
        if (playback) playbackByPage.set(pageKey, { ...playback, running: false });
      }
    };
    updateMotionPreference();
    media.addEventListener("change", updateMotionPreference);

    const playback = playbackByPage.get(pageKey);
    if (playback) {
      setActiveIndex(playback.index);
      setFinished(playback.completed);
      if (!media.matches && playback.running && !playback.completed) setRunning(true);
    } else {
      const firstVisit: Playback = { index: 0, running: !media.matches, completed: false };
      playbackByPage.set(pageKey, firstVisit);
      setRunning(firstVisit.running);
    }

    return () => media.removeEventListener("change", updateMotionPreference);
  }, [pageKey]);

  useEffect(() => {
    if (!running || reducedMotion) return;
    const timer = window.setTimeout(() => {
      const nextIndex = activeIndex === slides.length - 1 ? 0 : activeIndex + 1;
      setOutgoingIndex(activeIndex);
      setActiveIndex(nextIndex);
      const completed = nextIndex === 0;
      setRunning(!completed);
      setFinished(completed);
      playbackByPage.set(pageKey, { index: nextIndex, running: !completed, completed });
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, pageKey, reducedMotion, running, slides.length]);

  useEffect(() => {
    if (outgoingIndex === null) return;
    const timer = window.setTimeout(() => setOutgoingIndex(null), 820);
    return () => window.clearTimeout(timer);
  }, [activeIndex, outgoingIndex]);

  const preloadIndex = (activeIndex + 1) % slides.length;
  const preloadIndices = reducedMotion
    ? [preloadIndex, (activeIndex - 1 + slides.length) % slides.length]
    : [preloadIndex];
  const changeManually = (direction: -1 | 1) => {
    const nextIndex = (activeIndex + direction + slides.length) % slides.length;
    setOutgoingIndex(activeIndex);
    setActiveIndex(nextIndex);
    setRunning(false);
    setFinished(false);
    playbackByPage.set(pageKey, {
      index: nextIndex,
      running: false,
      completed: false,
    });
  };

  const togglePlayback = () => {
    if (finished) return;
    const nextRunning = !running;
    setRunning(nextRunning);
    playbackByPage.set(pageKey, {
      index: activeIndex,
      running: nextRunning,
      completed: false,
    });
  };

  const renderSlide = (index: number, state: "active" | "outgoing") => {
    const slide = slides[index];
    return <div key={`${state}-${index}`} className={`hero-slide hero-slide-${state}`} aria-hidden={state === "outgoing"}>
      <Image src={slide.src} alt={state === "active" ? slide.alt : ""} fill sizes="(max-width: 768px) 88vw, 460px" priority={state === "active"} className="object-contain" />
      {slide.caption && state === "active" && <span className="hero-slide-caption">{slide.caption}</span>}
    </div>;
  };

  return <div className="hero-slideshow w-full">
    <div className={`${frameClassName} relative overflow-hidden bg-stone`} role="region" aria-label="Shop and owner achievement photos" aria-roledescription="carousel">
      <div className="hero-slide-window">
        {outgoingIndex !== null && outgoingIndex !== activeIndex && renderSlide(outgoingIndex, "outgoing")}
        {renderSlide(activeIndex, "active")}
        {preloadIndices.map((index) => <Image key={`preload-${index}`} src={slides[index].src} alt="" fill sizes="(max-width: 768px) 88vw, 460px" priority className="hero-slide-preload" aria-hidden="true" />)}
      </div>
    </div>
    <div className="hero-slideshow-controls" role="group" aria-label="Achievement photo slideshow controls">
      {reducedMotion ? <>
        <button type="button" onClick={() => changeManually(-1)} aria-label="Previous photo">← Previous</button>
        <span aria-live="polite">{activeIndex + 1} / {slides.length}</span>
        <button type="button" onClick={() => changeManually(1)} aria-label="Next photo">Next →</button>
      </> : <button type="button" onClick={togglePlayback} disabled={finished} aria-label={finished ? "Slideshow finished" : running ? "Pause slideshow" : "Play slideshow"}>
        {finished ? "Finished" : running ? "Ⅱ Pause" : "▶ Play"}
      </button>}
    </div>
  </div>;
}
