import {
    Router,
} from "express";

import {
    getUserById,
    login,
    loginWithGoogle,
    loginWithApple,
    register,
    setPassword,
} from "../services/auth/AuthService";

import {
    AuthenticatedRequest,
    requireAuth,
} from "../middleware/requireAuth";

import {
    createAppleAuthChallenge,
    consumeAppleAuthChallenge,
} from "../services/auth/AppleChallengeService";

import {
    errors as JoseErrors,
} from "jose";

import {
    appleChallengeRateLimit,
    appleLoginRateLimit
} from "../middleware/authRateLimit";

export const authRouter =
    Router();

authRouter.post(
    "/login",
    async (
        req,
        res
    ) => {
        try {
            const {
                email,
                password,
            } =
                req.body ?? {};

            if (
                typeof email !==
                "string" ||
                typeof password !==
                "string" ||
                !email.trim() ||
                !password
            ) {
                return res
                    .status(400)
                    .json({
                        error:
                            "Email and password are required",
                    });
            }

            const result =
                await login(
                    email.trim(),
                    password
                );

            if (!result) {
                return res
                    .status(401)
                    .json({
                        error:
                            "Invalid email or password",
                    });
            }

            return res.json(
                result
            );
        } catch (
        error
        ) {
            console.error(
                "Login failed:",
                error
            );

            return res
                .status(500)
                .json({
                    error:
                        "Unable to log in",
                });
        }
    }
);

authRouter.post(
    "/google",
    async (
        req,
        res
    ) => {
        try {
            const {
                idToken,
            } =
                req.body ?? {};

            if (
                typeof idToken !==
                "string" ||
                !idToken.trim()
            ) {
                return res
                    .status(400)
                    .json({
                        error:
                            "Google ID token is required",
                    });
            }

            const result =
                await loginWithGoogle(
                    idToken.trim()
                );

            if (!result) {
                return res
                    .status(401)
                    .json({
                        error:
                            "Unable to authenticate with Google",
                    });
            }

            return res.json(
                result
            );
        } catch (
        error
        ) {
            console.error(
                "Google login failed:",
                error
            );

            return res
                .status(500)
                .json({
                    error:
                        "Unable to log in with Google",
                });
        }
    }
);

authRouter.post("/apple/challenge", appleChallengeRateLimit, async (_req, res) => {
        try {
            const challenge =
                await createAppleAuthChallenge();

            res.set(
                "Cache-Control",
                "no-store"
            );

            return res.json(challenge);

        } catch (error) {
            console.error(
                "Unable to create Apple challenge:",
                error
            );

            return res.status(500).json({
                error:
                    "Unable to initialise Apple Sign In",
            });
        }
    }
);

authRouter.post("/apple", appleLoginRateLimit, async (req, res) => {
        try {
            const {
                identityToken,
                challengeId,
                displayName,
            } = req.body ?? {};

            if (
                typeof identityToken !== "string" ||
                !identityToken.trim() ||
                identityToken.length > 16384 ||
                typeof challengeId !== "string" ||
                !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
                    challengeId
                ) ||
                (
                    displayName != null &&
                    typeof displayName !== "string"
                )
            ) {
                return res.status(400).json({
                    error:
                        "Invalid Apple authentication request",
                });
            }

            const expectedNonce =
                await consumeAppleAuthChallenge(
                    challengeId
                );

            if (!expectedNonce) {
                return res.status(401).json({
                    error:
                        "Apple authentication challenge expired or already used",
                });
            }

            const result =
                await loginWithApple(
                    identityToken.trim(),
                    expectedNonce,
                    typeof displayName === "string"
                        ? displayName.trim().slice(0, 200)
                        : null
                );

            if (!result) {
                return res.status(401).json({
                    error:
                        "Invalid Apple credentials",
                });
            }

            res.set(
                "Cache-Control",
                "no-store"
            );

            return res.json(result);

        } catch (error) {
            if (error instanceof Error) {
                if (
                    error.message ===
                    "APPLE_ACCOUNT_LINK_REQUIRED"
                ) {
                    return res.status(409).json({
                        error:
                            "An account already exists. Please sign in using your existing login method.",
                    });
                }

                if (
                    error.message ===
                    "APPLE_EMAIL_REQUIRED"
                ) {
                    return res.status(400).json({
                        error:
                            "A verified Apple email address is required to create an account.",
                    });
                }

                if (
                    error.message ===
                    "Invalid Apple authentication nonce" ||
                    error.message ===
                    "Invalid Apple user identity" ||
                    error instanceof JoseErrors.JWTExpired ||
                    error instanceof JoseErrors.JWTClaimValidationFailed ||
                    error instanceof JoseErrors.JWTInvalid ||
                    error instanceof JoseErrors.JWSInvalid ||
                    error instanceof JoseErrors.JWSSignatureVerificationFailed ||
                    error instanceof JoseErrors.JOSEAlgNotAllowed ||
                    error instanceof JoseErrors.JWKSNoMatchingKey
                ) {
                    return res.status(401).json({
                        error:
                            "Invalid Apple credentials",
                    });
                }
            }

            console.error(
                "Apple authentication failed:",
                error
            );

            return res.status(500).json({
                error:
                    "Unable to log in with Apple",
            });
        }
    }
);

authRouter.get(
    "/me",
    requireAuth,
    async (
        req: AuthenticatedRequest,
        res
    ) => {
        try {
            const userId =
                req.auth
                    ?.userId;

            if (!userId) {
                return res
                    .status(401)
                    .json({
                        error:
                            "Authentication required",
                    });
            }

            const user =
                await getUserById(
                    userId
                );

            if (!user) {
                return res
                    .status(404)
                    .json({
                        error:
                            "User not found",
                    });
            }

            return res.json(
                user
            );
        } catch (
        error
        ) {
            console.error(
                "Unable to load current user:",
                error
            );

            return res
                .status(500)
                .json({
                    error:
                        "Unable to load current user",
                });
        }
    }
);

authRouter.put(
    "/password",
    requireAuth,
    async (
        req: AuthenticatedRequest,
        res
    ) => {
        try {
            const userId =
                req.auth?.userId;

            if (!userId) {
                return res
                    .status(401)
                    .json({
                        error:
                            "Authentication required",
                    });
            }

            const {
                password,
            } =
                req.body ?? {};

            if (
                typeof password !==
                "string" ||
                password.length < 8
            ) {
                return res
                    .status(400)
                    .json({
                        error:
                            "Password must be at least 8 characters",
                    });
            }

            await setPassword(
                userId,
                password
            );

            return res.json({
                success: true,
            });
        } catch (
        error
        ) {
            console.error(
                "Unable to set password:",
                error
            );

            return res
                .status(500)
                .json({
                    error:
                        "Unable to set password",
                });
        }
    }
);

authRouter.post(
    "/register",
    async (
        req,
        res
    ) => {
        try {
            const {
                email,
                password,
                displayName,
            } =
                req.body ?? {};

            if (
                typeof email !==
                "string" ||
                !email.trim()
            ) {
                return res
                    .status(400)
                    .json({
                        error:
                            "Email is required",
                    });
            }

            if (
                typeof password !==
                "string" ||
                password.length < 8
            ) {
                return res
                    .status(400)
                    .json({
                        error:
                            "Password must be at least 8 characters",
                    });
            }

            if (
                displayName !==
                undefined &&
                displayName !==
                null &&
                typeof displayName !==
                "string"
            ) {
                return res
                    .status(400)
                    .json({
                        error:
                            "Invalid display name",
                    });
            }

            const result =
                await register(
                    email,
                    password,
                    displayName ?? null
                );

            return res
                .status(201)
                .json(
                    result
                );
        } catch (error) {
            if (
                error instanceof Error &&
                error.message ===
                "EMAIL_ALREADY_EXISTS"
            ) {
                return res
                    .status(409)
                    .json({
                        error:
                            "An account already exists with this email",
                    });
            }

            console.error(
                "Unable to register user:",
                error
            );

            return res
                .status(500)
                .json({
                    error:
                        "Unable to create account",
                });
        }
    }
);
