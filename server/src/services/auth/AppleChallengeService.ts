import {
    randomBytes,
    randomUUID,
} from "node:crypto";

import {
    pool,
} from "../../database/postgres";

export type AppleAuthChallenge = {
    challengeId: string;
    nonce: string;
};

export async function createAppleAuthChallenge():
    Promise<AppleAuthChallenge> {

    const challengeId =
        randomUUID();

    const nonce =
        randomBytes(32)
            .toString("hex");

    await pool.query(
        `
        INSERT INTO apple_auth_challenges (
            challenge_id,
            nonce,
            expires_at
        )
        VALUES (
            $1,
            $2,
            NOW() + INTERVAL '5 minutes'
        )
        `,
        [
            challengeId,
            nonce,
        ]
    );

    return {
        challengeId,
        nonce,
    };
}

export async function consumeAppleAuthChallenge(
    challengeId: string
): Promise<string | null> {

    const result =
        await pool.query(
            `
            DELETE FROM apple_auth_challenges

            WHERE challenge_id = $1
              AND expires_at > NOW()

            RETURNING nonce
            `,
            [
                challengeId,
            ]
        );

    return result.rows[0]?.nonce ??
        null;
}

export async function cleanupAppleAuthChallenges():
    Promise<void> {

    await pool.query(
        `
        DELETE FROM apple_auth_challenges
        WHERE expires_at <= NOW()
        `
    );
}
