import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';
import { Container, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
const ViewEmp = () => {
  const [employees , setEmployees] =useState([]);

  const navigate= useNavigate();

  const fetchEmp= async()=>{
    const baseURL = "http://localhost:8080/all-employees";
     
    const res =await axiosInstance.get(baseURL);
    //  console.log(response);
    setEmployees(res.data);
  }; 
   
  useEffect(()=>{
    fetchEmp();
  },[]);

  // console.log(employees);

  const editPage= id =>{
    // console.log(`/updateEmp/${id}`);
     navigate(`/updateEmp/${id}`) 
  } 
 
  // to delete employee
  const deleteEmployee =async (id)=>{
    try{
      await axiosInstance.delete(`http://localhost:8080/delete-employee/${id}`);
       toast.success("employee deleted");
       fetchEmp();
    }catch(error){
      toast.error(error);
    }
  }
  return (
    <Container>
      <Col >
      <Row>
        <h1>Emplloyee List </h1>
      </Row>
      </Col >
       
      <Col >
      <Row>
        <table border={2}>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Depertment</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
        
        <tbody>
            {
              employees.map((emp,i)=>{
               return(
                <tr key={i}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.depertment}</td>
                  <td>{emp.salary}</td>
                  <td> 
                    <button className='btn btn-success' onClick={()=>editPage(emp.id)}>Edit</button>
                    <button className='btn btn-danger' onClick={()=>deleteEmployee(emp.id)}>Delete</button>
                  </td>
                </tr>
               ) 
              })
            }
        </tbody>

        </table>
      </Row>
      </Col>
    </Container>
  );
};

export default ViewEmp; 