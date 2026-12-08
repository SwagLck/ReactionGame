package repository

import (
	"context"
	"fmt"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"reaction-game-api/internal/domain"
)

type ScoreRepository struct {
	pool *pgxpool.Pool
}

func NewScoreRepository(pool *pgxpool.Pool) *ScoreRepository {
	return &ScoreRepository{pool: pool}
}

func (r *ScoreRepository) CreateScore(ctx context.Context, score domain.Score) (domain.Score, error) {
	rows, err := r.pool.Query(ctx, `
		INSERT INTO scores (user_name, average, best, worst, mistakes, created_at)
		VALUES ($1, $2, $3, $4, $5, $6)
		RETURNING id, user_name, average, best, worst, mistakes, created_at`,
		score.UserName, score.Average, score.Best, score.Worst, score.Mistakes, score.CreatedAt,
	)
	if err != nil {
		return domain.Score{}, fmt.Errorf("insert score: %w: %v", domain.ErrDatabase, err)
	}

	created, err := pgx.CollectOneRow(rows, pgx.RowToStructByName[domain.Score])
	if err != nil {
		return domain.Score{}, fmt.Errorf("read inserted score: %w: %v", domain.ErrDatabase, err)
	}

	return created, nil
}

func (r *ScoreRepository) RetrieveScores(ctx context.Context, filter domain.LeaderboardFilter) ([]domain.Score, error) {
	return nil, nil
}

var _ domain.ScoreRepository = (*ScoreRepository)(nil)
