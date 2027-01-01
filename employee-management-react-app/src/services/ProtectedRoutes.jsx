import React from 'react'
import { useAuth } from './AuthProvider'
import { Navigate } from 'react-router-dom';

const ProtectedRoutes = ({children}) => {
    const {isAuth}=useAuth();
    if(!isAuth){
        return <Navigate to='/login'/>

    }
    else{
        return children;
    }
 
} 

export default ProtectedRoutes
