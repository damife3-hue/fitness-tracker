import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

type NavItem = {
  to: string;
  label: string;
  icon: ReactNode;
  end?: boolean; // true means only match this exact address (needed for Home at "/")
};

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const ITEMS: NavItem[] = [
  { to: "/", label: "Home", end: true, icon: <Icon><path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" /></Icon> },
  { to: "/progress", label: "Progress", icon: <Icon><path d="M6 20v-6M12 20V8M18 20v-9" /></Icon> },
  { to: "/profile", label: "Profile", icon: <Icon><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></Icon> },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main">
      {ITEMS.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.end} className="nav-item">
          {item.icon}
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
