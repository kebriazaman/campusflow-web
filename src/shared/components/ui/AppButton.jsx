import React from "react";

export const AppButton = ({
  text,
  children,
  onClick,
  type = "button",
  className = "",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`
        px-4 py-2 rounded-md font-semibold transition duration-200
        ${disabled ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"}
        ${className}
      `}
    >
      {text || children}
    </button>
  );
};