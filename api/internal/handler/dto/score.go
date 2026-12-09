package dto

import "reaction-game-api/internal/domain"

type SubmitScoreRequest struct {
	Average  int `json:"average"  validate:"required,gt=0,lte=60000" example:"506" minimum:"1" maximum:"60000"`
	Best     int `json:"best"     validate:"required,gt=0,lte=60000,ltefield=Average" example:"455" minimum:"1" maximum:"60000"`
	Worst    int `json:"worst"    validate:"required,gt=0,lte=60000,gtefield=Average" example:"601" minimum:"1" maximum:"60000"`
	Mistakes int `json:"mistakes" validate:"gte=0" example:"2" minimum:"0"`
}

func (r SubmitScoreRequest) ToDomain() domain.Score {
	return domain.Score{
		Average:  r.Average,
		Best:     r.Best,
		Worst:    r.Worst,
		Mistakes: r.Mistakes,
	}
}

type ScoreResponse struct {
	ID        int    `json:"id"`
	Name      string `json:"name"`
	Average   int    `json:"average"`
	Best      int    `json:"best"`
	Worst     int    `json:"worst"`
	Mistakes  int    `json:"mistakes"`
	CreatedAt string `json:"createdAt"`
}

func NewScoreResponse(s domain.Score) ScoreResponse {
	return ScoreResponse{
		ID:        s.ID,
		Name:      s.UserName,
		Average:   s.Average,
		Best:      s.Best,
		Worst:     s.Worst,
		Mistakes:  s.Mistakes,
		CreatedAt: s.CreatedAt,
	}
}

const defaultTop = 10

type LeaderboardFilter struct {
	Top  int    `query:"top"  validate:"omitempty,min=1,max=50"`
	User string `query:"user"  validate:"omitempty,alpha,min=1,max=20"`
}

func (f LeaderboardFilter) ToDomain() domain.LeaderboardFilter {
	top := f.Top
	if top == 0 {
		top = defaultTop
	}

	return domain.LeaderboardFilter{
		Top:  top,
		User: f.User,
	}
}

type LeaderboardResponse struct {
	Scores []ScoreResponse `json:"scores"`
}

func NewLeaderboardResponse(scores []domain.Score) LeaderboardResponse {
	items := make([]ScoreResponse, 0, len(scores))
	for _, s := range scores {
		items = append(items, NewScoreResponse(s))
	}

	return LeaderboardResponse{Scores: items}
}

type ErrorResponse struct {
	Error string `json:"error" example:"best must be less than or equal to average"`
}
