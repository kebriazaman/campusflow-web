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
        w-full
        flex items-center justify-center
        px-4 py-2 text-sm
        rounded-btn font-medium
        bg-brand-600 text-white
        shadow-sm
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2

        ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-brand-700 hover:shadow-md"}
        ${className}
      `}
    >
      {text || children}
    </button>
  );
};