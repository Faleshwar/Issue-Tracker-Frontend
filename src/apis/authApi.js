import { authHttp } from "./http";

export const authApi = {
    login: (credentials)=>authHttp.post("/login", credentials),
    register: (credentials)=>authHttp.post("/register", credentials)
}