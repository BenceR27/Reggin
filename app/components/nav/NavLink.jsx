import { NavLink as RouterNavLink } from "react-router";

export function NavLink({ to, children, active }) {
  const base = "text-sm font-medium transition-colors duration-200 no-underline";

  if (active !== undefined) {
    return (
      <RouterNavLink to={to} className={`${base} ${active ? "text-white" : "text-white/75 hover:text-white"}`}>
        {children}
      </RouterNavLink>
    );
  }

  return (
    <RouterNavLink
      to={to}
      className={({ isActive }) =>
        `${base} ${isActive ? "text-white" : "text-white/75 hover:text-white"}`
      }
    >
      {children}
    </RouterNavLink>
  );
}
