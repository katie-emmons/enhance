import { puzzles } from "../data/puzzles";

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

      {categories.map((category) => (
        <details key={category} className="credits-category">
          <summary>{category}</summary>

          <div className="credits-list">
            {puzzles
              .filter((puzzle) => puzzle.category === category)
              .map((puzzle) => (
                <div key={puzzle.id} className="credit-item">
                  <p className="credit-text">
                    {puzzle.attribution.creditText}
                  </p>

                  <div className="credit-links">
                    <a
                      href={puzzle.attribution.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Original image
                    </a>

                    <a
                      href={puzzle.attribution.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {puzzle.attribution.license}
                    </a>
                  </div>

                  <p className="credit-modifications">
                    {puzzle.attribution.modifications}
                  </p>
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
