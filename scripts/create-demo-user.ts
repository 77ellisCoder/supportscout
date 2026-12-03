import "dotenv/config";

import { pool } from "../server/src/database/postgres";

import {
    register,
    setPassword,
} from "../server/src/services/auth/AuthService";

const EMAIL = "demo_user@supportscout.au";
const DISPLAY_NAME = "Demo User";

async function main(): Promise<void> {
    const password = process.env.DEMO_USER_PASSWORD;

    const resetPassword =
        process.argv.includes("--reset-password");

    if (
        !password ||
        password.length < 12 ||
        Buffer.byteLength(password, "utf8") > 72
    ) {
        throw new Error(
            "Password must be at least 12 characters and no more than 72 bytes."
        );
    }

    const existing = await pool.query(
        `
        SELECT
            user_id,
            email,
            display_name
        FROM users
        WHERE LOWER(email) = LOWER($1)
        `,
        [EMAIL]
    );

    if (existing.rows.length > 1) {
        throw new Error("Multiple matching accounts found.");
    }

    if (existing.rows.length === 1) {
        const user = existing.rows[0];

        console.log("Demo user already exists.");
        console.log("User ID:", user.user_id);
        console.log("Email:", user.email);

        if (!resetPassword) {
            console.log(
                "Use --reset-password to update the password."
            );
            return;
        }

        if (user.display_name !== DISPLAY_NAME) {
            throw new Error(
                "Existing account does not match the expected demo user."
            );
        }

        await setPassword(
            Number(user.user_id),
            password
        );

        console.log("Demo user password updated successfully.");

        return;
    }

    if (resetPassword) {
        throw new Error("Demo user does not exist.");
    }

    const result = await register(
        EMAIL,
        password,
        DISPLAY_NAME
    );

    console.log("");
    console.log("Demo user created successfully.");
    console.log("-------------------------------");
    console.log("User ID:", result.user.userId);
    console.log("Email:", result.user.email);
    console.log("Display name:", result.user.displayName);
    console.log("-------------------------------");
}

main()
    .catch((error) => {
        console.error("Demo user operation failed:", error.message);
        process.exitCode = 1;
    })
    .finally(async () => {
        await pool.end();
    });