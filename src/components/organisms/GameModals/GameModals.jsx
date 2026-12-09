import { MAX_CLICKS } from '../../../helpers/constants';
import NamePopup from '../NamePopup/NamePopup';
import PauseModal from '../../atoms/Modal/PauseModal';


export default function GameModals({
  showResult, paused,
  score, mistakes, average, averageOrNull, best, worst,
  onSubmit, onClose, onStart, onResume, onRestart, submitError
}) {
  return (
    <>
      {showResult && (
        <NamePopup
          average={average}
          best={best}
          worst={worst}
          mistakes={mistakes}
          score={score}
          maxClicks={MAX_CLICKS}
          onSubmit={onSubmit}
          onRestart={onStart}
          onClose={onClose}
          error={submitError}
        />
      )}

      {paused && (
        <PauseModal
          score={score}
          maxClicks={MAX_CLICKS}
          average={averageOrNull}
          onResume={onResume}
          onRestart={onStart}
          onExit={onRestart}
        />
      )}
    </>
  );
}