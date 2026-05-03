import { ROLES } from "./roles";

export const sidebarConfig = {
  [ROLES.SUPER_ADMIN]: [
    { label: "Dashboard", path: "/campusflow/dashboard" },
    { label: "Schools", path: "/campusflow/schools" },
    { label: "Users", path: "/campusflow/users" },
    { label: "Reports", path: "/campusflow/reports" },
    { label: "Settings", path: "/campusflow/settings" },
  ],

  [ROLES.ADMIN]: [
    { label: "Dashboard", path: "/campusflow/dashboard" },
    { label: "Classes", path: "/campusflow/classes" },
    { label: "Students", path: "/campusflow/students" },
    { label: "Teachers", path: "/campusflow/teachers" },
    { label: "Attendance", path: "/campusflow/attendance" },
    { label: "Finance", path: "/campusflow/finance" },
    { label: "Reports", path: "/campusflow/reports" },
  ],

  [ROLES.TEACHER]: [
    { label: "Classes", path: "/campusflow/classes" },
    { label: "Attendance", path: "/campusflow/attendance" },
  ],

  [ROLES.STUDENT]: [
    { label: "My Classes", path: "/campusflow/my-classes" },
  ],
};