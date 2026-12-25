/** YouTube's own player, exactly as YouTube embeds it: its thumbnail, its play button, its controls. */
export function Film({ id, title, about }: { id: string; title: string; about: string }) {
  return (
    <>
      <h2>“{title}”</h2>
      <p>{about}</p>
      <iframe
        className="pb-film-box"
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </>
  );
}
