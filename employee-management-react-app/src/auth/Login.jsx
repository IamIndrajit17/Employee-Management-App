import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import { useAuth } from '../services/AuthProvider';
import axiosInstance from '../services/axiosInstance';
 
 
const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  let navigate = useNavigate();

  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loginData = {
      username,
      password
    };

    try {
      const response = await axiosInstance.post(
        "http://localhost:8080/login",
        loginData
      );

      if (response.status === 200) {
        login();
        navigate("/");
      } else {
        alert("login failed");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h1>Login</h1>

        <Form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="username"
            name="username"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="password"
            name="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
 
          <input type="submit" value="Login" />

        </Form>

      </div>
    </div>
  );
};

export default Login;