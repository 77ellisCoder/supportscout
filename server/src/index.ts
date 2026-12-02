import "dotenv/config";

import cors from "cors";
import express from "express";

import { authRouter } from "./routes/auth";
import { adminRouter } from "./routes/admin";
import { bandsRouter } from "./routes/bands";
import { genresRouter } from "./routes/genres";
import { gigsRouter } from "./routes/gigs";
import { prContactsRouter } from "./routes/prContacts";
import { prCampaignsRouter } from "./routes/prCampaigns";
import { venuesRouter } from "./routes/venues"
import { initCalendarRouter } from "./routes/calendar";

import {
    cleanupAppleAuthChallenges
} from "./services/auth/AppleChallengeService";

import { pool } from "./database/postgres";

import {
    rehearsalProposalsRouter,
} from "./routes/rehearsalProposals";

import {
    rehearsalLocationsRouter,
} from "./routes/rehearsalLocations";

import {
    initSyncRouter,
} from "./routes/sync";

import {
    userBandsRouter,
} from "./routes/userBands";

const app = express();

const trustProxyHops = Number(
    process.env.TRUST_PROXY_HOPS ?? 0
);

if (Number.isInteger(trustProxyHops) && trustProxyHops > 0) {
    app.set("trust proxy", trustProxyHops);
}

const PORT = Number(
    process.env.API_PORT ?? 3001
);

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
    res.json({
        status: "ok",
    });
});

app.use("/auth", authRouter);
app.use("/admin", adminRouter);
app.use("/bands", bandsRouter);
app.use("/genres", genresRouter);
app.use("/gigs", gigsRouter);
app.use("/rehearsal-proposals", rehearsalProposalsRouter);
app.use("/rehearsal-locations", rehearsalLocationsRouter);
app.use("/pr-contacts", prContactsRouter);
app.use("/pr-campaigns", prCampaignsRouter);
app.use("/venues", venuesRouter);
app.use("/calendar", initCalendarRouter(pool));
app.use("/users", userBandsRouter);

app.use(
    "/sync",
    initSyncRouter(pool)
);

const APPLE_CHALLENGE_CLEANUP_INTERVAL = 15 * 60 * 1000;

async function runAppleChallengeCleanup(): Promise<void> {
    try {
        await cleanupAppleAuthChallenges();
    } catch (error) {
        console.error(
            "Apple challenge cleanup failed:",
            error
        );
    }
}

app.listen(PORT, () => {
    console.log(
        `SupportScout API running on port ${PORT}`
    );

    void runAppleChallengeCleanup();

    setInterval(
        () => void runAppleChallengeCleanup(),
        APPLE_CHALLENGE_CLEANUP_INTERVAL
    ).unref();

    console.log(
        "Apple challenge cleanup scheduled (15 minutes)"
    );
});