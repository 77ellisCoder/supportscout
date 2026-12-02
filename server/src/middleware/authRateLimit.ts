import { rateLimit } from "express-rate-limit";

const windowMs = 5 * 60 * 1000;

export const appleChallengeRateLimit = rateLimit({
    windowMs,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        error: "Too many authentication requests. Please try again later."
    }
});

export const appleLoginRateLimit = rateLimit({
    windowMs,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        error: "Too many login attempts. Please try again later."
    }
});
