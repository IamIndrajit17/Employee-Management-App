import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';
import Form from 'react-bootstrap/Form';

const Register = () => {
  const[formData , setFormData]=useState({
  
    firstname:"",
    lastname:"",
    username:"",
    password:"",
    confirmPassword:""

  });

  let navigate =useNavigate();
  const handleSubmit =async(e)=>{
    e.preventDefault();
    if(formData.password != formData.confirmPassword){
      alert("password not matched");
      return;
    }
    try{
   const response =await axiosInstance.post("http://localhost:8080/register",formData);
    if(response.status == 201){
      navigate("/login");

    }  
    else{
      alert("Registration failed");
    }
  }catch(error){
    console.log(error);
    
    }
  }

  const handleChange =(e)=>{
    setFormData({...formData ,[e.target.name]:e.target.value})
  }
  return (
    <div>
      <h1>Registration</h1>
      <Form onSubmit={handleSubmit}>
      <input type="text"  placeholder='firstname'
      name='firstname'
     value={formData.firstname}
      onChange={handleChange} />
      <br /><br />

      <input type="text" placeholder='lastname' 
      name='lastname' 
      value={formData.lastname}
     onChange={handleChange} />
     <br /><br />
     
      <input type="text" placeholder='username' 
      name='username' 
      value={formData.username}
     onChange={handleChange} />
     <br /><br />

     <input type='password' placeholder='password' 
      name='password' 
      value={formData.password}
     onChange={handleChange} />
     <br /><br />

         <input type='password' placeholder='confirm password' 
      name='confirmPassword' 
      value={formData.confirmPassword}
     onChange={handleChange} />
     <br /><br />
 
     <input type="submit" value="Register" />
    </Form>
    </div>
  );
};

export default Register; 