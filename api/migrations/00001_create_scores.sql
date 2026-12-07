-- +goose Up
CREATE TABLE IF NOT EXISTS scores (
    id          INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_name   VARCHAR(20) NOT NULL,
    average     INT NOT NULL,
    best        INT NOT NULL,
    worst       INT NOT NULL,
    mistakes    INT NOT NULL,
    created_at  VARCHAR(20) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_scores_average ON scores (average, created_at, id);

-- +goose Down
DROP INDEX IF EXISTS idx_scores_average;
DROP TABLE IF EXISTS scores;