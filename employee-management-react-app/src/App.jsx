
import React from 'react'
import NavbarComp from './Components/NavbarComp'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AddEmp from './pages/AddEmp'
import ViewEmp from './pages/ViewEmp'
import UpdateEmp from './pages/UpdateEmp'
import Register from './auth/Register' 
import Login from './auth/Login'
import AuthProvider from './services/AuthProvider';
import ProtectedRoutes from './services/ProtectedRoutes';
const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>

        <NavbarComp />

        <Routes>

          <Route path='/' element={<ProtectedRoutes> <ViewEmp /> </ProtectedRoutes>} />
          <Route path='/addEmp' element={<ProtectedRoutes> <AddEmp /> </ProtectedRoutes>} />
          <Route path='/updateEmp/:eid' element={<ProtectedRoutes> <UpdateEmp /> </ProtectedRoutes>} />   
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider> 
  )
}

export default App



