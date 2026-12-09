import { MAX_CLICKS, PENALTY } from '../helpers/constants';
import { useGame } from '../hooks/useGame';
import { CloseIcon } from '../components/atoms/Icons/Icons';

import Button from '../components/atoms/Buttons/BaseButton';
import Countdown from '../components/molecules/Countdown/Countdown';
import ProgressBar from '../components/molecules/ProgressBar/ProgressBar';
import Header from '../components/organisms/Header/Header';
import Board from '../components/organisms/Board/Board';
import Footer from '../components/organisms/Footer/Footer';
import StatsPanel from '../components/organisms/StatsPanel/StatsPanel';
import InfoPanel from '../components/organisms/InfoPanel/InfoPanel';
import GameModals from '../components/organisms/GameModals/GameModals';
import GameLayout from '../components/templates/GameLayout/GameLayout';
import WrongNotice from '../components/molecules/WrongNotice/WrongNotice';

export default function GamePage() {
  const game = useGame();

  return (
    <GameLayout
      header={
        <Header
          right={
              <Button variant="ghost" size="sm" onClick={game.restart}>
                <CloseIcon />
                Baigti
              </Button>
          }
        >
          <ProgressBar score={game.score} total={MAX_CLICKS} isRunning={game.isRunning} />
        </Header>
      }
      left={
        <StatsPanel
          lastTime={game.lastTime}
          delta={game.delta}
          average={game.averageOrNull}
          best={game.best}
          attempts={game.attempts}
        />
      }
      center={
        <div className="relative">
          {game.wrongNotice && (
            <div className="absolute bottom-full left-1/2 mb-4 w-5/7 -translate-x-1/2">
              <WrongNotice penalty={PENALTY} />
            </div>
          )}


          <Board
            litIndex={game.litIndex}
            wrongIndex={game.wrongIndex}
            onSquareClick={game.clickSquare}
          />
          <Countdown value={game.countdown} />
        </div>
      }
      right={
        <InfoPanel
          canStart={game.canStart}
          onStart={game.start}
          leaderboard={game.leaderboard}
          leaderboardLoading={game.leaderboardLoading}
          leadrboardError={game.leaderboardError}
        />
      }
      footer={<Footer penalty={PENALTY} />}
      modals={
        <GameModals
          showResult={game.showResult}
          paused={game.paused}
          score={game.score}
          mistakes={game.mistakes}
          average={game.average}
          averageOrNull={game.averageOrNull}
          best={game.best}
          worst={game.worst}
          onSubmit={game.submit}
          onClose={game.closeResult}
          onStart={game.start}
          onResume={game.resume}
          onRestart={game.restart}
        />
      }
    />
  );
}