import { jwtDecode } from "jwt-decode";

export const isAuthenticated = () => {    
    return !!localStorage.getItem('token');
}

export const decodeToken = (token) => {
    return jwtDecode(token);
};

export const logoutUser = () => {
    localStorage.removeItem('token');
}