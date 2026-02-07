import { jwtDecode } from "jwt-decode";
import { createContext, useContext, useEffect, useState } from "react";
import { projectApi } from "../apis/projectApi";
import { useAuthContext } from "./AuthContext";
import { usersApi } from "../apis/usersApi";

export const UserContext = createContext(null);


export const UserProvider = ({children})=>{

    const [myProjectId, setMyProjectId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [myProfile, setMyProfile] = useState({});


    const {role} = useAuthContext();
    

    const getProjectId = async ()=>{
        setLoading(true);
        try{
            const res = await projectApi.getProjectId();
            if(res.status === 200){
                setMyProjectId(res.data.projectId);
            }
        }catch(err){
            console.error(err);
        }finally{
            setLoading(false);
        }
    }

    const getMyProfile = async ()=>{
        try{
            const res = await usersApi.getMyProfile();
            if(res.status === 200){
                setMyProfile(res.data);
            }
        }catch(err){
            console.log(err);
        }
    }

    
   

    useEffect(()=>{
        const token = localStorage.getItem("authToken");
        if(token && !myProjectId){
            //console.log("fetchedId")
            const data = jwtDecode(token);
            if(data.role === "MANAGER"){
                getProjectId();
            }
        }
    }, [myProjectId, role])


    const values = {myProjectId, loading, myProfile, getMyProfile}

    return <UserContext.Provider value={values}>{children}</UserContext.Provider>
}

export const useUserContext = ()=> useContext(UserContext);