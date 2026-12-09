import { MAX_CLICKS, PENALTY } from '../../../helpers/constants';
import BaseButton from '../../atoms/Buttons/BaseButton';
import HowToPlayCard from '../HowToPlayCard/HowToPlayCard';
import Leaderboard from '../Leaderboard/Leaderboard';

export default function InfoPanel({ canStart, onStart, leaderboard, leaderboardLoading, leaderboardError }) {
  return (
    <aside className="relative flex w-95 flex-col gap-4">
      {canStart && (
        <BaseButton onClick={onStart} className="absolute bottom-full left-0 mb-4 w-full">
          Start
        </BaseButton>
      )}

      <HowToPlayCard maxClicks={MAX_CLICKS} penalty={PENALTY} />
      <Leaderboard 
        entries={leaderboard}
        loading={leaderboardLoading}
        error={leaderboardError}
      />
    </aside>
  );
}