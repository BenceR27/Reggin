import { useCallback, useRef, useState } from "react";
import { Popover } from "./Popover";
import { useAuth } from "../../lib/auth";

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "?") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/** Account button for a logged-in user: an avatar that opens a small panel with their details and logout. */
export function UserMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  if (!user) return null;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        title={user.displayName}
        aria-label={`Fiók: ${user.displayName}`}
        className="w-10 h-10 shrink-0 rounded-full border border-white/20 hover:border-white/40 bg-white/10 text-white text-sm font-bold flex items-center justify-center transition-colors cursor-pointer"
      >
        {initials(user.displayName)}
      </button>

      {open && (
        <Popover anchorRef={buttonRef} onClose={close} label="Fiók" width={256}>
          <p className="text-xs text-[var(--text-muted)] mb-1">Bejelentkezve mint</p>
          <p className="font-black break-words">{user.displayName}</p>
          <p className="text-xs text-[var(--text-muted)] break-all mb-4">{user.email}</p>
          <button
            type="button"
            onClick={() => {
              close();
              logout();
            }}
            className="w-full px-4 py-2 rounded-lg border border-[var(--border-input)] text-sm font-semibold hover:border-[var(--pill-hover-border)] transition-colors cursor-pointer"
          >
            Kilépés
          </button>
        </Popover>
      )}
    </>
  );
}