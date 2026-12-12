import { puzzles } from "../data/puzzles";
import ImageAttribution from "./ImageAttribution";

type ImageCreditsScreenProps = {
  onBack: () => void;
};

function ImageCreditsScreen({
  onBack,
}: ImageCreditsScreenProps) {
  const categories = [
    ...new Set(puzzles.map((puzzle) => puzzle.category)),
  ];

  return (
    <div className="credits-screen">
      <h2>Image Credits</h2>

      <p className="credits-intro">
        Enhance is made possible by the talented photographers
        who freely share their work.
      </p>

      <p className="credits-intro">
  Photographs are cropped as needed and progressively
  pixelated during gameplay. Modified versions of images
  licensed under Creative Commons Attribution-ShareAlike
  are distributed under their respective original licenses.
</p>

<p className="credits-warning">
  <strong>Spoiler warning:</strong> The image credits contain
  photograph titles and links that may reveal answers to
  current and future puzzles.
</p>

      {categories.map((category) => (
        <details key={category} className="credits-category">
          <summary>{category}</summary>

          <div className="credits-list">
            {puzzles.filter((puzzle) => puzzle.category === category).map((puzzle) => (
                <div className="credit-item" key={puzzle.id}>
  <ImageAttribution attribution={puzzle.attribution} />
</div>
              ))}
          </div>
        </details>
      ))}

      <button
        className="button button-primary"
        onClick={onBack}
      >
        Back to Home
      </button>
    </div>
  );
}

export default ImageCreditsScreen;
