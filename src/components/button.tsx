import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

// The main mint action button used across the app.
export default function Button({ children, type = "button", disabled, onClick }: ButtonProps) {
  return (
    <button type={type} className="submit" disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
