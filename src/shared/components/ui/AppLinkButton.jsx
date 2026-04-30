import React from "react";
import { Link } from "react-router-dom";

export const AppLinkButton = ({
  to,
  children,
  className = "",
  variant = "primary",
  fullWidth = false,
}) => {
  const baseStyle =
    "px-4 py-2 rounded-md font-semibold transition duration-200 text-center";

  const variants = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    secondary: "bg-gray-200 text-black hover:bg-gray-300",
    danger: "bg-red-500 text-white hover:bg-red-600",
  };

  return (
    <Link
      to={to}
      className={`
        ${baseStyle}
        ${variants[variant]}
        ${fullWidth ? "block w-full" : "inline-block"}
        ${className}
      `}
    >
      {children}
    </Link>
  );
};