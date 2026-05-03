import { ROLES } from "./roles";

export const PERMISSIONS = {

    MANAGE_SHOOLS: 'manage_shools',
    VIEW_SCHOOLS: 'view_schools',

    MANAGE_USERS: 'manage_users',
    VIEW_USERS: 'view_users',

};


export const ROLE_PERMISSIONS = {
    [ROLES.SUPER_ADMIN]: 
    [
        PERMISSIONS.MANAGE_SHOOLS, 
        PERMISSIONS.VIEW_SCHOOLS, 
        PERMISSIONS.MANAGE_USERS, 
        PERMISSIONS.VIEW_USERS,
        // OTHER SUPER ADMIN PERMISSIONS
    ],

}