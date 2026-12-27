type Props = { file: string; title: string; length: string };

export function Film({ file, title, length }: Props) {
  return (
    <figure className="film">
      <video
        controls
        playsInline
        preload="none"
        poster={`/films/${file}.jpg`}
        width={720}
        height={1280}
        aria-label={`Film: ${title}`}
      >
        <source src={`/films/${file}.mp4`} type="video/mp4" />
      </video>
      <figcaption>
        <strong>{title}</strong>
        <span>{length}</span>
      </figcaption>
    </figure>
  );
}
