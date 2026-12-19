import type { LoginPayload, LoginResponse, UserProfile } from "../types";
import { httpRequest } from "./http";

export const authService = {
  login(payload: LoginPayload): Promise<LoginResponse> {
    return httpRequest<LoginResponse>("/api/login", {
      method: "POST",
      body: JSON.stringify(payload),
      auth: false,
    });
  },

  logout(): Promise<void> {
    return httpRequest<void>("/api/logout", {
      method: "POST",
    });
  },

  me(): Promise<UserProfile> {
    return httpRequest<UserProfile>("/api/me");
  },
};