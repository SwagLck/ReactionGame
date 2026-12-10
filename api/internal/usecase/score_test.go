package usecase_test

import (
	"context"
	"errors"
	"reaction-game-api/internal/mocks"
	"testing"

	"reaction-game-api/internal/domain"
	"reaction-game-api/internal/usecase"
)

const fixedTime = "2026-12-06T10:15:00Z"

func newUseCase(repo *mocks.ScoreRepository) *usecase.ScoreUseCase {
	return &usecase.ScoreUseCase{
		Scores: repo,
		Now:    func() string { return fixedTime },
	}
}

func TestSubmit_SetsCreatedAtAndSaves(t *testing.T) {
	repo := &mocks.ScoreRepository{}
	uc := newUseCase(repo)

	saved, err := uc.Submit(context.Background(), domain.Score{
		UserName: "Tomas",
		Average:  506,
		Best:     455,
		Worst:    601,
		Mistakes: 2,
	})
	if err != nil {
		t.Fatalf("expected no error, got %v", err)
	}
	if saved.CreatedAt != fixedTime {
		t.Errorf("Created at %v, wanted %v", saved.CreatedAt, fixedTime)
	}
	if saved.ID != 1 {
		t.Errorf("Created id %v, want 1", saved.ID)
	}
	if len(repo.CreateScoreCalls) != 1 {
		t.Errorf("CreateScore called %v times, want 1", len(repo.CreateScoreCalls))
	}
	got := repo.CreateScoreCalls[0]
	if got.UserName != "Tomas" {
		t.Errorf("repository received %+v", got)
	}
}

func TestLeaderboard_PassesFilterAndReturnsScores(t *testing.T) {
	want := []domain.Score{{ID: 1, UserName: "Tomas", Average: 450}}
	repo := &mocks.ScoreRepository{
		RetrieveScoreFunc: func(ctx context.Context, filter domain.LeaderboardFilter) ([]domain.Score, error) {
			return want, nil
		},
	}
	uc := newUseCase(repo)
	filter := domain.LeaderboardFilter{Top: 3, User: "tom"}

	got, err := uc.Leaderboard(context.Background(), filter)
	if err != nil {
		t.Fatalf("expected no error, got %v", err)
	}
	if len(repo.RetrieveScoreCalls) != 1 || repo.RetrieveScoreCalls[0] != filter {
		t.Errorf("repository got filters %+v, want %+v", repo.RetrieveScoreCalls, want)
	}
	if len(got) != 1 || got[0].UserName != "Tomas" {
		t.Errorf("scores = %+v, want %+v", got, want)
	}
}

func TestLeaderboard_ReturnsRepositoryError(t *testing.T) {
	repo := &mocks.ScoreRepository{
		RetrieveScoreFunc: func(ctx context.Context, filter domain.LeaderboardFilter) ([]domain.Score, error) {
			return nil, domain.ErrDatabase
		},
	}
	uc := newUseCase(repo)

	_, err := uc.Leaderboard(context.Background(), domain.LeaderboardFilter{Top: 10})

	if !errors.Is(err, domain.ErrDatabase) {
		t.Errorf("error = %v, want domain.ErrDatabase", err)
	}
}
