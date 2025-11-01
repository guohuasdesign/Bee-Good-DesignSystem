import React from "react";
import "./BeeGoodButton.css";

export type BeeGoodButtonProps = {
  children: React.ReactNode;
  variant?: "filled" | "outline" | "text-only";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  onClick?: () => void;
};

export function BeeGoodButton({
  children,
  variant = "filled",
  size = "medium",
  disabled = false,
  onClick,
}: BeeGoodButtonProps) {
  return (
    <button
      className={`bee-btn bee-btn--${variant} bee-btn--${size}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default BeeGoodButton;
