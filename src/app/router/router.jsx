import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootRedirect } from "./RootRedirect";
import { ProtectedRoute } from "./ProtectedRoutes";
import { LoginPage } from "../../modules/auth/pages/LoginPage";
import { NotFoundPage } from "../../shared/components/ui/NotFoundPage";

const router = createBrowserRouter([

    { path: '/', element: <RootRedirect /> },
    { path: '/login', element: <LoginPage /> },

    { path: '*', element: <NotFoundPage/> },
]);


export default function AppRouter() {
    return <RouterProvider router={router} />
}