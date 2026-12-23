import { useState } from "react";
import { generateShareText } from "../utils/shareResults";

type ResultsScreenProps = {
  scores: Record<string, number>;
  totalScore: number;
  maxScore: number;
  totalCategories: number;
  correctAnswers: number;
  challengeDate: string;
  newChallengeAvailable: boolean;
  onStartNewChallenge: () => void;
};

function ResultsScreen({
  scores,
  totalScore,
  maxScore,
  totalCategories,
  correctAnswers,
  challengeDate,
  newChallengeAvailable,
  onStartNewChallenge,
}: ResultsScreenProps) {
  const [shareMessage, setShareMessage] = useState("");

  const handleShare = async () => {
    const shareText = generateShareText(scores, challengeDate);

    try {
      await navigator.clipboard.writeText(shareText);
      setShareMessage("Copied to clipboard!");
    } catch (error) {
      console.error("Failed to copy results:", error);
      setShareMessage("Unable to copy results.");
    }
  };

  const formattedDate = new Date(
    `${challengeDate}T00:00:00`
  ).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="results-screen">
      <div className="results-heading">
        <h2>Challenge complete!</h2>
        <p>{formattedDate}</p>
      </div>

      <div className="results-card">
        {Object.entries(scores).map(([category, score]) => (
          <div key={category} className="category-result">
            <div className="category-result-heading">
              <h3>{category}</h3>
              <span className="result-points">
                {score.toLocaleString()} pts
              </span>
            </div>

            <div className="result-squares" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <span
                  key={index}
                  className={`result-square ${
                    index < score / 200 ? "active" : ""
                  }`}
                />
              ))}
            </div>
          </div>
        ))}

        <hr className="results-divider" />

        <div className="results-summary">
          <div className="result-stat">
            <p>Correct</p>
            <h2>{correctAnswers}/{totalCategories}</h2>
          </div>

          <div className="result-stat">
            <p>Total score</p>
            <h2>{totalScore.toLocaleString()}</h2>
            <p className="result-stat-caption">
              out of {maxScore.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <button
        className="button button-primary"
        onClick={handleShare}
      >
        {shareMessage === "Copied to clipboard!"
  ? "Copied to Clipboard"
  : "Share Results"}
      </button>

      {shareMessage &&
  shareMessage !== "Copied to clipboard!" && (
    <p role="status">{shareMessage}</p>
  )}

      {newChallengeAvailable ? (
  <>
    <button
      className="button button-secondary"
      onClick={onStartNewChallenge}
    >
      Play Today's Challenge
    </button>

    <p className="results-footer">
      A new challenge is available!
    </p>
  </>
) : (
  <p className="results-footer">
    Come back tomorrow for a new challenge.
  </p>
)}
    </div>
  );
}

export default ResultsScreen;