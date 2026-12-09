package handler

import (
	"errors"
	"log/slog"
	"net/http"
	"reaction-game-api/internal/handler/dto"

	"github.com/go-playground/validator/v10"
	"github.com/labstack/echo/v4"

	"reaction-game-api/internal/domain"
)

func HTTPErrorHandler(err error, c echo.Context) {
	if c.Response().Committed {
		return
	}

	code := http.StatusInternalServerError
	message := "internal server error"

	var fieldErrors validator.ValidationErrors
	var httpErr *echo.HTTPError

	switch {
	case errors.As(err, &fieldErrors):
		code = http.StatusBadRequest
		message = ValidationMessage(err)
	case errors.As(err, &httpErr):
		code = httpErr.Code
		if text, ok := httpErr.Message.(string); ok {
			message = text
		}

	case errors.Is(err, domain.ErrDatabase):

	default:
		slog.Error("unexpected error", "error", err)
	}

	if err := c.JSON(code, dto.ErrorResponse{Error: message}); err != nil {
		slog.Error("write error response", "error", err)
	}
}
