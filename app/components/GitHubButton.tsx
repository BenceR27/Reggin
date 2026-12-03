const CLIENT_ID: string | undefined = import.meta.env.VITE_GITHUB_CLIENT_ID;
export const githubEnabled = Boolean(CLIENT_ID);

export const GITHUB_STATE_KEY = "reggin_github_state";
export const githubRedirectUri = () => `${window.location.origin}/belepes/github`;

const GitHubLogo = () => (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

/** Dark "GitHub" sign-in button. Sends the browser to GitHub; GitHub returns to /belepes/github with a code. */
export function GitHubButton() {
  if (!CLIENT_ID) return null;

  const start = () => {
    const state = crypto.randomUUID();
    try {
      sessionStorage.setItem(GITHUB_STATE_KEY, state);
    } catch {}
    const params = new URLSearchParams({
      client_id: CLIENT_ID,
      redirect_uri: githubRedirectUri(),
      scope: "user:email",
      state,
    });
    window.location.href = `https://github.com/login/oauth/authorize?${params}`;
  };

  return (
    <button
      type="button"
      onClick={start}
      className="inline-flex items-center justify-center gap-3 w-full max-w-[280px] px-4 py-2.5 rounded-xl bg-[#131314] text-white text-sm font-semibold border border-[#8e918f] hover:bg-[#1f1f20] transition-colors cursor-pointer"
    >
      <GitHubLogo />
      Belépés GitHub-bal
    </button>
  );
}
