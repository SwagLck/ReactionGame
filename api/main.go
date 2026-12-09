package main

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"os"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/labstack/echo/v4"
	echoSwagger "github.com/swaggo/echo-swagger"

	_ "reaction-game-api/docs"
	"reaction-game-api/internal/handler"
	"reaction-game-api/internal/repository"
	"reaction-game-api/internal/usecase"
	"reaction-game-api/migrations"
)

// @title        ReactionGame API
// @version      1.0
// @description  Saves finished games and serves the leaderboard.
// @host         localhost:3000
// @BasePath     /
func main() {
	if err := run(); err != nil {
		slog.Error("startup failed", "error", err)
		os.Exit(1)
	}
}

func run() error {
	ctx := context.Background()

	databaseURL := os.Getenv("DATABASE_URL")
	if databaseURL == "" {
		return fmt.Errorf("DATABASE_URL is required")
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}

	pool, err := pgxpool.New(ctx, databaseURL)
	if err != nil {
		return fmt.Errorf("create pool: %w", err)
	}
	defer pool.Close()

	pingCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	if err := pool.Ping(pingCtx); err != nil {
		return fmt.Errorf("ping database: %w", err)
	}

	if err := migrations.Up(ctx, pool); err != nil {
		return fmt.Errorf("run migrations: %w", err)
	}

	scores := repository.NewScoreRepository(pool)
	scoreHandler := &handler.ScoreHandler{
		Validator: handler.NewValidator(),
		ScoreUC:   &usecase.ScoreUseCase{Scores: scores, Now: now},
	}

	e := echo.New()
	e.HTTPErrorHandler = handler.HTTPErrorHandler

	e.POST("/v1/scores", scoreHandler.SubmitScore)
	e.GET("/v1/scores", scoreHandler.GetLeaderboard)
	e.GET("/swagger/*", echoSwagger.WrapHandler)

	slog.Info("server started", "port", port)

	if err := e.Start(":" + port); err != nil && !errors.Is(err, http.ErrServerClosed) {
		return fmt.Errorf("start server: %w", err)
	}

	return nil
}

// correct format so we can easily have timestamps and compare times
func now() string {
	return time.Now().UTC().Format(time.RFC3339)
}
