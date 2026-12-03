import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import type { Route } from "./+types/github-callback";
import { Page } from "../components/layout";
import { useAuth } from "../lib/auth";
import { GITHUB_STATE_KEY, githubRedirectUri } from "../components/GitHubButton";

export function meta({}: Route.MetaArgs) {
  return [{ title: "GitHub belépés - Reggin" }];
}

// A GitHub code can only be used once, so share the request between React StrictMode's double effect.
let pending: { code: string; promise: Promise<void> } | null = null;

export default function GitHubCallback() {
  const { githubLogin } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [error, setError] = useState("");

  useEffect(() => {
    const code = params.get("code");
    const state = params.get("state");
    let expected: string | null = null;
    try {
      expected = sessionStorage.getItem(GITHUB_STATE_KEY);
    } catch {}

    if (!code || !state || state !== expected) {
      if (!pending) setError("A GitHub belépés nem sikerült, próbáld újra.");
      return;
    }
    if (pending?.code !== code) {
      try {
        sessionStorage.removeItem(GITHUB_STATE_KEY);
      } catch {}
      pending = { code, promise: githubLogin(code, githubRedirectUri()) };
    }
    pending.promise
      .then(() => navigate("/", { replace: true }))
      .catch((err) => setError(err instanceof Error ? err.message : "Hiba történt, próbáld újra."));
  }, []);

  return (
    <Page>
      <section className="pt-28 pb-20 min-h-screen bg-[var(--bg-light)]">
        <div className="max-w-md mx-auto px-6 text-center">
          {error ? (
            <>
              <p role="alert" className="text-sm text-red-500 mb-4">{error}</p>
              <Link to="/belepes" className="text-sm font-semibold text-[var(--primary)]">Vissza a belépéshez</Link>
            </>
          ) : (
            <p className="text-sm text-[var(--text-dark)]">Belépés GitHub-bal…</p>
          )}
        </div>
      </section>
    </Page>
  );
}
