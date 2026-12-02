import {
    API_URL,
} from "../../config/environment";

import {
    AuthStorage,
} from "../storage/AuthStorage";

import {
    getErrorMessage,
} from "../../utils/error";

export type AuthUser = {
    userId: number;
    email: string;
    displayName: string | null;
};

export type LoginResponse = {
    token: string;
    user: AuthUser;
};

export async function login(
    email: string,
    password: string
): Promise<LoginResponse> {
    const response =
        await fetch(
            `${API_URL}/auth/login`,
            {
                method:
                    "POST",

                headers: {
                    "Content-Type":
                        "application/json",
                },

                body:
                    JSON.stringify(
                        {
                            email,
                            password,
                        }
                    ),
            }
        );

    const body =
        await response.json();

    if (!response.ok) {
        throw new Error(
            getErrorMessage(
                body,
                "Unable to log in"
            )
        );
    }

    return body;
}

export async function register(
    email: string,
    password: string,
    displayName: string
): Promise<LoginResponse> {
    const response =
        await fetch(
            `${API_URL}/auth/register`,
            {
                method:
                    "POST",

                headers: {
                    "Content-Type":
                        "application/json",
                },

                body:
                    JSON.stringify({
                        email,
                        password,
                        displayName,
                    }),
            }
        );

    const body =
        await response.json();

    if (!response.ok) {
        throw new Error(
            getErrorMessage(
                body,
                "Unable to create account"
            )
        );
    }

    return body;
}

export async function googleLogin(
    idToken: string
): Promise<{
    token: string;
    user: AuthUser;
}> {
    const response =
        await fetch(
            `${API_URL}/auth/google`,
            {
                method:
                    "POST",

                headers: {
                    "Content-Type":
                        "application/json",
                },

                body:
                    JSON.stringify({
                        idToken,
                    }),
            }
        );

    const body =
        await response.json();

    if (!response.ok) {
        throw new Error(
            getErrorMessage(
                body,
                "Unable to log in with Google"
            )
        );
    }

    return body;
}

export async function getCurrentUser(
    token: string
): Promise<AuthUser> {
    const response =
        await fetch(
            `${API_URL}/auth/me`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`,
                },
            }
        );

    const body =
        await response.json();

    if (!response.ok) {
        throw new Error(
            getErrorMessage(
                body,
                "Unable to load user"
            )
        );
    }

    return body;
}

export async function setPassword(
    password: string
): Promise<void> {
    const token =
        await AuthStorage.getToken();

    if (!token) {
        throw new Error(
            "Authentication required"
        );
    }

    const response =
        await fetch(
            `${API_URL}/auth/password`,
            {
                method:
                    "PUT",

                headers: {
                    "Content-Type":
                        "application/json",

                    Authorization:
                        `Bearer ${token}`,
                },

                body:
                    JSON.stringify({
                        password,
                    }),
            }
        );

    const body =
        await response.json();

    if (!response.ok) {
        throw new Error(
            getErrorMessage(
                body,
                "Unable to set password"
            )
        );
    }
}

export type AppleAuthChallenge = {
    challengeId: string;
    nonce: string;
};

export async function getAppleAuthChallenge():
    Promise<AppleAuthChallenge> {

    const response =
        await fetch(
            `${API_URL}/auth/apple/challenge`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json",
                },
            }
        );

    const body =
        await response.json();

    if (!response.ok) {
        throw new Error(
            getErrorMessage(
                body,
                "Unable to initialise Apple Sign In"
            )
        );
    }

    return body;
}

export async function appleLogin(
    identityToken: string,
    challengeId: string,
    displayName: string | null
): Promise<LoginResponse> {

    const response =
        await fetch(
            `${API_URL}/auth/apple`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json",
                },

                body:
                    JSON.stringify({
                        identityToken,
                        challengeId,
                        displayName,
                    }),
            }
        );

    const body =
        await response.json();

    if (!response.ok) {
        throw new Error(
            getErrorMessage(
                body,
                "Unable to log in with Apple"
            )
        );
    }

    return body;
}