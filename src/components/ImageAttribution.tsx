import type { Puzzle } from "../data/puzzles";

type ImageAttributionProps = {
  attribution: Puzzle["attribution"];
  compact?: boolean;
};

export default function ImageAttribution({
  attribution,
  compact = false,
}: ImageAttributionProps) {
  if (compact) {
    return (
      <p className="credit-compact">
        {attribution.author} ·{" "}
        <a
          href={attribution.licenseUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {attribution.license}
        </a>
        {" · "}
        <a
  href={attribution.sourceUrl}
  target="_blank"
  rel="noopener noreferrer"
>
  {attribution.sourceUrl.includes("commons.wikimedia.org")
    ? "Wikimedia Commons"
    : "Flickr"}
</a>
      </p>
    );
  }

  // Keep the existing return statement below
  return (
    <div className="image-attribution">
      {attribution.title && (
        <p className="credit-title">{attribution.title}</p>
      )}

      <p className="credit-text">{attribution.creditText}</p>

      <div className="credit-links">
        <a
          href={attribution.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Original image
        </a>

        <a
          href={attribution.licenseUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {attribution.license}
        </a>
      </div>

      {attribution.modifications && (
        <p className="credit-modifications">
          {attribution.modifications}
        </p>
      )}
    </div>
  );
}
