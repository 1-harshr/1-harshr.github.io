"use client";

import { useEffect, useRef, useState } from "react";

/** A silent looping recording: plays only while on screen, and stays still for people who ask for less motion. */
export function LoopVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!stopped.current) video.play().catch(() => {});
      },
      { threshold: 0.15 },
    );
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className={`pb-loop ${className ?? ""}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        role="img"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" onClick={toggle} aria-label={playing ? "Pause the video" : "Play the video"}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
        </svg>
      </button>
    </div>
  );
}
