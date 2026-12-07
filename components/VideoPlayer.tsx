/**
 * Shared player for the site's short vertical videos.
 * Self-hosted MP4 from /public/videos, native controls, poster still.
 * All videos are 9:16 vertical; if a landscape video is added later,
 * give this component an aspect prop instead of hard-coding a new one.
 */
export function VideoPlayer({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  return (
    <video
      className="aspect-[9/16] w-full rounded-xl bg-deep-soft object-cover"
      controls
      preload="metadata"
      playsInline
      poster={poster}
      aria-label={label}
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
}
