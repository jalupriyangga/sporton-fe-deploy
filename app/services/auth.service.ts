import { fetchAPI } from "../lib/api";
import { LoginCredentials, LoginResponse } from "../types";

export const login = async (
    credentials: LoginCredentials
): Promise<LoginResponse> => {
    const res = await fetchAPI<LoginResponse>("/auth/signin", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
    });

    // Simpan token di local storage
    if (res.token) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("user", JSON.stringify(res.user));
    }

    return res;
};

export const logout = () => {
    // hapus token dan user dari local storage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};

