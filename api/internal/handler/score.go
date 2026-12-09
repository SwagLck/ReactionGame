package handler

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
	"github.com/labstack/echo/v4"

	"reaction-game-api/internal/handler/dto"
	"reaction-game-api/internal/usecase"
)

type ScoreHandler struct {
	Validator *validator.Validate
	ScoreUC   *usecase.ScoreUseCase
}

// SubmitScore godoc
// @Summary      Save a finished game
// @Description  Stores the final values of a game. The player name comes from the X-User-Name header, the server sets createdAt. Checks run in this order: header, body, save.
// @Tags         scores
// @Accept       json
// @Produce      json
// @Param        X-User-Name  header  string                  true  "Player name, 1-20 letters a-z"  maxlength(20)
// @Param        body         body    dto.SubmitScoreRequest  true  "Final values in whole milliseconds"
// @Success      201  {object}  dto.ScoreResponse
// @Failure      400  {object}  dto.ErrorResponse
// @Failure      500  {object}  dto.ErrorResponse
// @Router       /v1/scores [post]
func (h *ScoreHandler) SubmitScore(c echo.Context) error {
	name := strings.TrimSpace(c.Request().Header.Get("X-User-Name"))
	if err := h.Validator.Var(name, "required,alpha,min=1,max=20"); err != nil {
		return echo.NewHTTPError(http.StatusBadRequest, "X-User-Name is required ad must be 1-20 letters a-z")
	}

	var req dto.SubmitScoreRequest
	if err := c.Bind(&req); err != nil {
		return echo.NewHTTPError(http.StatusBadRequest, "request body must be valid JSON with whole numbers")
	}

	if err := h.Validator.Struct(req); err != nil {
		return err
	}

	score := req.ToDomain()
	score.UserName = name

	saved, err := h.ScoreUC.Submit(c.Request().Context(), score)
	if err != nil {
		return err
	}

	return c.JSON(http.StatusCreated, dto.NewScoreResponse(saved))
}

// GetLeaderboard godoc
// @Summary      Leaderboard
// @Description  Returns the best scores, fastest average first. Equal averages are ordered by the earlier score.
// @Tags         scores
// @Produce      json
// @Param        top   query  int     false  "How many scores to return (1-50)"  minimum(1)  maximum(50)  default(10)
// @Param        user  query  string  false  "Part of a player name, case-insensitive, letters a-z"  maxlength(20)
// @Success      200  {object}  dto.LeaderboardResponse
// @Failure      400  {object}  dto.ErrorResponse
// @Failure      500  {object}  dto.ErrorResponse
// @Router       /v1/scores [get]
func (h *ScoreHandler) GetLeaderboard(c echo.Context) error {
	var req dto.LeaderboardFilter
	if err := c.Bind(&req); err != nil {
		return echo.NewHTTPError(http.StatusBadRequest, "top must be a whole number")
	}

	req.User = strings.TrimSpace(req.User)

	if err := h.Validator.Struct(req); err != nil {
		return err
	}

	scores, err := h.ScoreUC.Leaderboard(c.Request().Context(), req.ToDomain())
	if err != nil {
		return err
	}

	return c.JSON(http.StatusOK, dto.NewLeaderboardResponse(scores))
}
