package usecase

import (
	"context"
	"log/slog"
	"reaction-game-api/internal/domain"
)

type ScoreUseCase struct {
	Scores domain.ScoreRepository
	Now    func() string
}

func (uc *ScoreUseCase) Submit(ctx context.Context, score domain.Score) (domain.Score, error) {
	score.CreatedAt = uc.Now()

	saved, err := uc.Scores.CreateScore(ctx, score)
	if err != nil {
		slog.Error("Submit score", "error", err)
		return domain.Score{}, err
	}

	return saved, nil
}

func (uc *ScoreUseCase) Leaderboard(ctx context.Context, filter domain.LeaderboardFilter) ([]domain.Score, error) {
	scores, err := uc.Scores.RetrieveScores(ctx, filter)
	if err != nil {
		slog.Error("Leaderboard", "error", err)
		return nil, err
	}

	return scores, nil
}
