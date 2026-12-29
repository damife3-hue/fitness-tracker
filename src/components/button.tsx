import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  variant?: "primary" | "outline";
};

// The main mint action button used across the app.
export default function Button({ children, type = "button", disabled, onClick, variant = "primary" }: ButtonProps) {
  return (
    <button type={type} className={variant === "outline" ? "outline-btn" : "submit"} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
