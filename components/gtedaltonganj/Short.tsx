"use client";

import { useState } from "react";

/** The YouTube video, as a picture until it's pressed, so nothing loads from YouTube before then. */
export function Short({ id, cover, title }: { id: string; cover: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="gd-short">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Play the video: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
          <img src={cover} alt="" width={720} height={1280} loading="lazy" />
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      )}
    </div>
  );
}
