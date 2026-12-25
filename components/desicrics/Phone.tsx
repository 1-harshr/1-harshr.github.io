/** A real screenshot of the app in a plain phone frame. All of them are 1080 × 2424 on the phone. */
export function Phone({ src, alt, first = false }: { src: string; alt: string; first?: boolean }) {
  return (
    <div className="dc-phone">
      {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed for this frame */}
      <img src={src} alt={alt} width={720} height={1616} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} />
    </div>
  );
}
