import { jwtDecode } from "jwt-decode";

export const isAuthenticated = () => {    
    return !!localStorage.getItem('token');
}

export const decodeToken = () => {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
        console.log(jwtDecode(token));
        return jwtDecode(token);
    } catch (e) {
        return null;
    }
}


export const logoutUser = () => {
    localStorage.removeItem('token');
}