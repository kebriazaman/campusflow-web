import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoutes";
import { RootRedirect } from "./RootRedirect";
import { LoginPage } from "../../modules/auth/pages/LoginPage";
import { NotFoundPage } from "../../shared/components/ui/NotFoundPage";
import { MainLayout } from "../../layouts/MainLayout";
import { Dashboard } from "../../modules/dashboard/Dashboard";
import { RoleProtected } from "./RoleProtected";

import { SchoolsPage } from "../../modules/schools/SchoolsPage";
import { UsersPage } from "../../modules/users/UsersPage";
import { ReportsPage } from "../../modules/reports/ReportsPage";
import { SettingsPage } from "../../modules/settings/SettingsPage";
import { ClassesPage } from "../../modules/classes/ClassesPage";
import { StudentsPage } from "../../modules/students/StudentsPage";
import { TeachersPage } from "../../modules/teachers/TeachersPage";
import { AttendancePage } from "../../modules/attendance/AttendancePage";
import { FinancePage } from "../../modules/finance/FinancePage";
import { MyClassesPage } from "../../modules/my-classes/MyClassesPage";

const router = createBrowserRouter([
    { path: '/', element: <RootRedirect /> },
    { path: '/login', element: <LoginPage /> },

    {
        path: '/campusflow',
        element: <ProtectedRoute><MainLayout /></ProtectedRoute>,
        children: [
            {
                path: "dashboard",
                element: (
                    <RoleProtected allowedRoles={["super_admin", "admin"]}>
                        <Dashboard />
                    </RoleProtected>
                ),
            },
            {
                path: "schools",
                element: (
                    <RoleProtected allowedRoles={["super_admin"]}>
                        <SchoolsPage />
                    </RoleProtected>
                ),
            },
            {
                path: "users",
                element: (
                    <RoleProtected allowedRoles={["super_admin"]}>
                        <UsersPage />
                    </RoleProtected>
                ),
            },
            {
                path: "reports",
                element: (
                    <RoleProtected allowedRoles={["super_admin", "admin"]}>
                        <ReportsPage />
                    </RoleProtected>
                ),
            },
            {
                path: "settings",
                element: (
                    <RoleProtected allowedRoles={["super_admin"]}>
                        <SettingsPage />
                    </RoleProtected>
                ),
            },
            {
                path: "classes",
                element: (
                    <RoleProtected allowedRoles={["admin", "teacher"]}>
                        <ClassesPage />
                    </RoleProtected>
                ),
            },
            {
                path: "students",
                element: (
                    <RoleProtected allowedRoles={["admin"]}>
                        <StudentsPage />
                    </RoleProtected>
                ),
            },
            {
                path: "teachers",
                element: (
                    <RoleProtected allowedRoles={["admin"]}>
                        <TeachersPage />
                    </RoleProtected>
                ),
            },
            {
                path: "attendance",
                element: (
                    <RoleProtected allowedRoles={["admin", "teacher"]}>
                        <AttendancePage />
                    </RoleProtected>
                ),
            },
            {
                path: "finance",
                element: (
                    <RoleProtected allowedRoles={["admin"]}>
                        <FinancePage />
                    </RoleProtected>
                ),
            },
            {
                path: "my-classes",
                element: (
                    <RoleProtected allowedRoles={["student"]}>
                        <MyClassesPage />
                    </RoleProtected>
                ),
            },
        ]
    },

    { path: '*', element: <NotFoundPage /> },
]);

export default function AppRouter() {
    return <RouterProvider router={router} />
}