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
