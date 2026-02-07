import axios from "axios";
import{ BACKEND_URL} from "./../Urls.js"


/**
 * Used for Protected endpoints. Automatically attaches the Bearer token to every request.
 */
export const http = axios.create({
    baseURL: `${BACKEND_URL}/api/v1`,
});


/**
 * Used for Public endpoints like Login, Registration. Does not attach a token.
 */
export const authHttp = axios.create({
    baseURL: `${BACKEND_URL}/api/auth`,
})


/**
 * http: Instance for authenticated requests
 * Automatically syncs with localStorage 'authToken'
 */
http.interceptors.request.use((config)=>{
    const token = localStorage.getItem("authToken");

    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }

    return config;
}, (error)=>{
    return Promise.reject(error);
})