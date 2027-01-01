import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext();

export const useAuth =()=> useContext(AuthContext);
const AuthProvider = ({children}) => {
    const[isAuth , setIsAuth]= useState(()=>{
return localStorage.getItem("isAuth") === 'true'; 
   });
    const login =()=>{
        setIsAuth(true);
        localStorage.setItem("isAuth",true);
    }
    const logout=()=>{
      setIsAuth(false);
      localStorage.removeItem("isAuth"); 
    }
  return (
<AuthContext.Provider value={{isAuth, login, logout}}> 
         {children}
    </AuthContext.Provider>
  ) 
} 

export default AuthProvider
