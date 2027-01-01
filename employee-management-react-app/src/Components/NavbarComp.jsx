import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/AuthProvider';

const NavbarComp = () => {
  const {isAuth , logout}= useAuth();

  const navigate = useNavigate();

  const logoutUser=()=>{
    logout();
    navigate("/login");
  }
  return (
    <Navbar bg="primary" variant="dark" expand="lg">
      <Container>
     <Navbar.Brand as={Link} to="/">Employee App</Navbar.Brand>
 
        <Nav className="" style={{ color: "white" }}>
          <Link to="/addEmp" className='me-3' style={{ color: "white", textDecoration: "none" }}>Add Employee</Link>
          <Link to="/" className='me-3' style={{ color: "white", textDecoration: "none" }}>View Employee</Link>
           <Link to="/register" className='me-3' style={{ color: "white", textDecoration: "none" }}>Register</Link>
        
        {
          isAuth == true ?    <button  className='p-1 btn btn-danger ' onClick={logoutUser}>Logout</button> :  <Link to="/login" className='me-3 btn btn-success' style={{ color: "white", textDecoration: "none" }}>Login</Link> 

        }
        </Nav>
      </Container>
    </Navbar>
  );
};

export default NavbarComp;


