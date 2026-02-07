import React from 'react'
import { useAuthContext } from '../context/AuthContext'
import { Navigate, Outlet } from 'react-router-dom';
import Loader from '../components/Loader';

const PublicRoutes = () => {

    const rolePaths = {
        system_admin: "/sys-admin/dashboard",
        admin: "/admin/dashboard",
        manager: "/manager/dashboard",
        developer:"/developer/profile"
};

    const {user, loading} = useAuthContext();
    const {role} = useAuthContext();
    if(loading) return <Loader/>
    return user ? <Navigate to={rolePaths[role]}/> : <Outlet/>;
}

export default PublicRoutes
