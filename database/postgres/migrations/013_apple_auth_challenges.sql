CREATE TABLE apple_auth_challenges (
    challenge_id UUID PRIMARY KEY,

    nonce TEXT NOT NULL UNIQUE,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT NOW(),

    expires_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX idx_apple_auth_challenges_expires_at
    ON apple_auth_challenges(expires_at);
