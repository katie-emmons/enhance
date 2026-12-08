import PixelatedImage from "./PixelatedImage";

type NewChallengeScreenProps = {
  onStartNewChallenge: () => void;
};

function NewChallengeScreen({
  onStartNewChallenge,
}: NewChallengeScreenProps) {
  return (
    <>
      <PixelatedImage
        image="/images/elephant.jpg"
        level={1}
      />

      <div className="home-intro">
        <h2>A new challenge awaits!</h2>
      </div>

      <button
        className="button button-primary"
        onClick={onStartNewChallenge}
      >
        Play Today's Challenge
      </button>
    </>
  );
}

export default NewChallengeScreen;