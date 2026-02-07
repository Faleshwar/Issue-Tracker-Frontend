
import Loader from '../components/Loader';
import { useAuthContext } from '../context/AuthContext'
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {

  
    const {user, loading} = useAuthContext();
    if(loading) return <Loader/>;
    return user? <Outlet/> : <Navigate to={"/login"} replace/>
}

export default ProtectedRoute
