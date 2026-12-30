import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  variant?: "primary" | "outline" | "selection";
  active? : boolean
};

const variantClass = {
  primary: "submit",
  outline: "outline-btn",
  selection: "select-btn",
};

// The main mint action button used across the app.
export default function Button({ children, type = "button", disabled, onClick, variant = "primary", active }: ButtonProps) {
  return (
    <button type={type} className={active ? `${variantClass[variant]} is-active`: variantClass[variant]} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
