import PixelatedImage from "./PixelatedImage";
import type { Puzzle } from "../data/puzzles";
import { isCorrectGuess } from "../utils/answerMatching";
import { useState } from "react";
import ImageAttribution from "./ImageAttribution";

type PlayingScreenProps = {
  puzzle: Puzzle;
  level: number;
  setLevel: (level: number) => void;
  guess: string;
  setGuess: (guess: string) => void;
  message: string;
  setMessage: (message: string) => void;
  onNextPuzzle: () => void;
  score: number;
  setScore: (score: number) => void;
  onCorrectAnswer: () => void;
  allCategoriesComplete: boolean;
  puzzleStatus: "playing" | "solved" | "gaveUp";
  setPuzzleStatus: (status: "playing" | "solved" | "gaveUp") => void;
  onGiveUp: () => void;
};

function PlayingScreen({
  puzzle,
  level,
  setLevel,
  guess,
  setGuess,
  message,
  setMessage,
  onNextPuzzle,
  score,
  setScore,
  onCorrectAnswer,
  allCategoriesComplete,
  puzzleStatus,
  setPuzzleStatus,
  onGiveUp,
}: PlayingScreenProps) {

  const [incorrectGuessCount, setIncorrectGuessCount] = useState(0);

  const handleGuess = () => {
  if (puzzleStatus !== "playing") {
    return;
  }

  if (isCorrectGuess(guess, puzzle)) {
    setMessage("🎉 Correct!");
    setPuzzleStatus("solved");
    onCorrectAnswer();
  } else {
    setMessage("❌ Try again!");
    setIncorrectGuessCount((previous) => previous + 1);
  }
};

    return (
    <div className="playing-screen">
      <div className="puzzle-info">
        <h3>{puzzle.category}</h3>
        <span className="puzzle-score">
          {score.toLocaleString()} pts
        </span>
      </div>

      <PixelatedImage
  image={puzzle.image}
  level={puzzleStatus === "solved" ? 5 : level}
/>
{puzzleStatus !== "playing" && (
  <ImageAttribution 
  attribution={puzzle.attribution}
  compact={true}
  />
)}

      <div className="enhancement-indicator">
        <div className="level-squares" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <span
              key={index}
              className={`level-square ${
                index < level ? "active" : ""
              }`}
            />
          ))}
        </div>

        <p>
  {puzzleStatus === "solved"
    ? `Solved at Level ${level}`
    : `Level ${level} of 5`}
</p>
      </div>

            {puzzleStatus === "playing" && (
        <>
          <input
            type="text"
            placeholder="Who or what is this?"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleGuess();
              }
            }}
            className="guess-input"
          />

          <div className="game-actions">
            <button
              className="button button-primary"
              onClick={handleGuess}
            >
              Guess
            </button>

            {level < 5 && (
              <button
                className="button button-secondary"
                onClick={() => {
                  setLevel(level + 1);
                  setScore(score - 200);
                }}
              >
                Enhance
              </button>
            )}

            {level === 5 && (
              <button
                className="button button-secondary"
                onClick={onGiveUp}
              >
                Give Up
              </button>
            )}
          </div>
        </>
      )}

      {message && (
  <p
    key={incorrectGuessCount}
    className={`guess-feedback ${
      puzzleStatus === "playing" ? "incorrect-feedback" : ""
    }`}
    role="status"
  >
    {message}
  </p>
)}

      {puzzleStatus !== "playing" && (
        <button
          className="button button-primary"
          onClick={onNextPuzzle}
        >
          {allCategoriesComplete
            ? "View Results"
            : "Back to Categories"}
        </button>
      )}
</div>
  );
}
      
export default PlayingScreen;