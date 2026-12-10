import PixelatedImage from "./PixelatedImage";

type HomeScreenProps = {
  categories: string[];
  scores: Record<string, number>;
  onSelectCategory: (category: string) => void;
  allCategoriesComplete: boolean;
  onViewResults: () => void;
  onViewCredits: () => void;
};

function HomeScreen({
  categories,
  scores,
  allCategoriesComplete,
  onSelectCategory,
  onViewResults,
  onViewCredits,
}: HomeScreenProps) {
  return (
    <>
      <PixelatedImage
        image="/images/elephant.jpg"
        level={1}
      />

      <div className="home-intro">
        <h2>Identify the image.</h2>
        <p>
          Guess the image before it becomes clear.
          The fewer enhancements you need, the more
          points you earn.
        </p>
      </div>

      <section className="daily-challenge">
        <h3>Today's Challenge</h3>

        <div className="category-list">
          {categories.map((category) => {
            const completed = scores[category] !== undefined;

            return (
              <button
                key={category}
                className="button button-primary"
                disabled={completed}
                onClick={() => onSelectCategory(category)}
              >
                {completed
                  ? `${scores[category] > 0 ? "✓" : "✕"} ${category} — ${scores[category]}`
                  : category}
              </button>
            );
          })}
        </div>

        {allCategoriesComplete && (
          <button
            className="button button-secondary"
            onClick={onViewResults}
          >
            View Results
          </button>
        )}
      </section>
      <button
  className="credits-link"
  onClick={onViewCredits}
>
  Image Credits
</button>
    </>
  );
}

export default HomeScreen;