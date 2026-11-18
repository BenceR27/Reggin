import { useLayoutEffect, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";

/**
 * A dropdown panel anchored under a button. It is rendered in document.body above everything else
 * (including the flying hero logo) and kept inside the viewport on small screens.
 */
export function Popover({
  anchorRef,
  onClose,
  label,
  width = 288,
  children,
}: {
  anchorRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  label: string;
  width?: number;
  children: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const place = () => {
      const rect = anchorRef.current?.getBoundingClientRect();
      if (!rect) return;
      const w = Math.min(width, window.innerWidth - 24);
      const left = Math.min(Math.max(12, rect.right - w), window.innerWidth - w - 12);
      setPos({ top: rect.bottom + 12, left, width: w });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [anchorRef, width]);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target) || anchorRef.current?.contains(target)) return;
      onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [anchorRef, onClose]);

  if (!pos) return null;
  return createPortal(
    <div
      ref={panelRef}
      role="dialog"
      aria-label={label}
      style={{ top: pos.top, left: pos.left, width: pos.width }}
      className="fixed z-[70] max-h-[calc(100vh-6rem)] overflow-y-auto bg-[var(--surface)] text-[var(--text-dark)] border border-[var(--border-color)] rounded-xl p-4 shadow-[var(--shadow-panel)]"
    >
      {children}
    </div>,
    document.body,
  );
}