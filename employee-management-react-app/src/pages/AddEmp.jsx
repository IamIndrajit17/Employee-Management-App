import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';
import { toast } from 'react-toastify';
const AddEmp = () => {
  const [formData, setFormData] = useState({
    id: "", 
    name: "",
    depertment: "",
    salary: "" 
  });
 
  let navigate = useNavigate();

  const handleChange= e=>{
    setFormData({
      ...formData, [e.target.name]: e.target.value
    })
  }; 
  const handleSubmit =async (e)=>{
   e.preventDefault();
   console.log(formData); 
  try{
  const response=  await axiosInstance.post("http://localhost:8080/add-employee",formData);
    console.log(response.data);
    toast.success("Employee added successfully");
    navigate("/");
  }catch(error){
    toast.error("Employee not created :"+error); 
  }
  

  }
  return <Container>
     
    <h1>Add Employee</h1>
    <Form onSubmit={handleSubmit}>
      <input type="number" readOnly placeholder='employee id'
      name='id'
     value={formData.id}
      onChange={handleChange} />
      <br /><br />

      <input type="text" placeholder='employee name' 
      name='name' 
      value={formData.name}
     onChange={handleChange} />
     <br /><br />
     
      <input type="text" placeholder='employee depertment' 
      name='depertment' 
      value={formData.depertment}
     onChange={handleChange} />
     <br /><br />

     <input type="number" placeholder='employee salary' 
      name='salary' 
      value={formData.salary}
     onChange={handleChange} />
     <br /><br />

     <input type="submit" value="Add Employee" />
    </Form>
    <Link to="/">Back to Home Page</Link>
  </Container>;
};
 
export default AddEmp;