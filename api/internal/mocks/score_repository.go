package mocks

import (
	"context"

	"reaction-game-api/internal/domain"
)

type ScoreRepository struct {
	CreateScoreFunc   func(ctx context.Context, score domain.Score) (domain.Score, error)
	RetrieveScoreFunc func(ctx context.Context, filter domain.LeaderboardFilter) ([]domain.Score, error)

	CreateScoreCalls   []domain.Score
	RetrieveScoreCalls []domain.LeaderboardFilter
}

func (m *ScoreRepository) CreateScore(ctx context.Context, score domain.Score) (domain.Score, error) {
	m.CreateScoreCalls = append(m.CreateScoreCalls, score)

	if m.CreateScoreFunc != nil {
		return m.CreateScoreFunc(ctx, score)
	}

	score.ID = len(m.CreateScoreCalls)
	return score, nil
}

func (m *ScoreRepository) RetrieveScores(ctx context.Context, filter domain.LeaderboardFilter) ([]domain.Score, error) {
	m.RetrieveScoreCalls = append(m.RetrieveScoreCalls, filter)

	if m.RetrieveScoreFunc != nil {
		return m.RetrieveScoreFunc(ctx, filter)
	}

	return []domain.Score{}, nil
}
