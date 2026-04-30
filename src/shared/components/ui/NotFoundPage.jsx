import React from "react";
import { AppLinkButton } from "./AppLinkButton";

export const NotFoundPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-lg text-center space-y-4">

        <h1 className="text-7xl font-extrabold text-blue-500">404</h1>

        <h2 className="text-2xl font-bold text-gray-800">
          Page Not Found
        </h2>

        <p className="text-gray-500">
          The page you are looking for doesn’t exist or has been moved.
        </p>

        <AppLinkButton to="/login" fullWidth >
          Go Back Home
        </AppLinkButton>

      </div>
    </div>
  );
};