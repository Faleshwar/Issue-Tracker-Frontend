import { createContext, useContext, useEffect, useState } from "react";
import {authApi} from "../apis/authApi"
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";

export const AuthContext = createContext(null);

export const AuthProvider = ({children})=>{

    const [user, setUser] = useState(null);
    const [role, setRole] = useState("developer");
    const [loading, setLoading] = useState(true);

    const login = async (credentials)=>{
        setLoading(true);
        try{
            const res = await authApi.login(credentials);
            if(res.status === 200){
                setUser("User 1");
                localStorage.setItem("user", "User 1");
                const decoded = jwtDecode(res.data.jwt);
                setRole(decoded.role.toLowerCase());
                localStorage.setItem("authToken", res.data.jwt);
            }
        }catch(err){
            toast.error("Invalid email or password")
            console.error(err);
        }finally{
            setLoading(false);
        }
    }

    const logout = ()=>{
        setLoading(true);
        setUser(null);
        localStorage.removeItem("user");
        localStorage.removeItem("authToken");
        setLoading(false);
    }

    const register = async (credentials)=>{
        setLoading(true);
        try{
            const res = await authApi.register(credentials);
           
            if(res.status === 201){
                setUser("User 1");
                localStorage.setItem("user", "User 1");
                const decoded = jwtDecode(res.data.jwt);
                setRole(decoded.role.toLowerCase());
                localStorage.setItem("authToken", res.data.jwt);
            }
        }catch(err){
            toast.error("Registration failed");
            console.error(err);
        }finally{
            setLoading(false);
        }
    }




    useEffect(()=>{
        const jwt = localStorage.getItem("authToken");
        setLoading(true);
        if(!user){
           if(jwt){
            setUser(localStorage.getItem("user"));
             const r = jwtDecode(jwt);
             setRole(r.role.toLowerCase());
           }
        }

        if(jwt){
            const decoded = jwtDecode(jwt);
            const expiredInMillis = decoded.exp*1000;
            const currInMillis = Date.now();
            //console.log(expiredInMillis+" "+currInMillis)
            if(expiredInMillis < currInMillis){
                logout();
            }
        }
        setLoading(false);
    },[role])

    return <AuthContext.Provider value={{user, loading, role, login, logout, register}}>{children}</AuthContext.Provider>
}

export const useAuthContext = ()=>useContext(AuthContext);