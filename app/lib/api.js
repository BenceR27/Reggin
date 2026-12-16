import { toCar,} from "../components/sections/carsData";

export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

export async function fetchCars() {
  try {
    const res = await fetch(`${API_URL}/cars`);
    if (!res.ok) return [];
    return ((await res.json())).map(toCar);
  } catch {
    return [];
  }
}

export class ApiError extends Error {
  status;
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function post(path, body) {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    credentials: "include",
    headers: body === undefined ? {} : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) {
    let message = "Hiba történt, próbáld újra.";
    try {
      const data = await res.json();
      if (typeof data.error === "string") message = data.error;
      else if (data.errors) message = Object.values(data.errors).flat()[0] ?? message;
    } catch {}
    throw new ApiError(res.status, message);
  }
  return res.status === 204 ? (undefined) : res.json();
}

export const register = (email, password, displayName) =>
  post("/auth/register", { email, password, displayName });

export const login = (email, password) =>
  post("/auth/login", { email, password });

// The refresh token lives in an httpOnly cookie, so the browser sends it automatically.
// Share one in-flight request so React StrictMode's double effect doesn't rotate the cookie twice.
let refreshing = null;
export function refresh() {
  refreshing ??= post("/auth/refresh").finally(() => {
    refreshing = null;
  });
  return refreshing;
}

export const googleLogin = (accessToken) => post("/auth/google", { accessToken });

export const githubLogin = (code, redirectUri) =>
  post("/auth/github", { code, redirectUri });

export const logout = () => post("/auth/logout");
export async function fetchMe(accessToken) {
  const res = await fetch(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${accessToken}` } });
  return res.ok ? res.json() : null;
}