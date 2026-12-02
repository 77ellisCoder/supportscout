import {
    createRemoteJWKSet,
    jwtVerify,
} from "jose";

const APPLE_ISSUER =
    "https://appleid.apple.com";

const appleKeys =
    createRemoteJWKSet(
        new URL(
            `${APPLE_ISSUER}/auth/keys`
        )
    );

export async function verifyAppleIdentityToken(
    identityToken: string,
    expectedNonce: string
) {
    const audience =
        process.env.APPLE_CLIENT_ID ??
        "au.supportscout.app";

    const { payload } =
        await jwtVerify(
            identityToken,
            appleKeys,
            {
                issuer: APPLE_ISSUER,
                audience,
                algorithms: ["RS256"],
                requiredClaims: [
                    "sub",
                    "exp",
                    "iat",
                    "nonce",
                ],
            }
        );

    if (
        !expectedNonce ||
        payload.nonce !== expectedNonce
    ) {
        throw new Error(
            "Invalid Apple authentication nonce"
        );
    }

    if (!payload.sub) {
        throw new Error(
            "Invalid Apple user identity"
        );
    }

    const emailVerified =
        payload.email_verified === true ||
        payload.email_verified === "true";

    return {
        providerUserId: payload.sub,

        email:
            emailVerified &&
            typeof payload.email === "string"
                ? payload.email.trim()
                : null,

        emailVerified,
    };
}