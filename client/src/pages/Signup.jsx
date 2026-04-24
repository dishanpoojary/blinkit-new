import React, { useState } from 'react';
import axios from 'axios';
import {Link} from 'react-router-dom';
import './Signup.css';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState();

  const handleSubmit =  (e) => {
    e.preventDefault();
    try{
        const res = axios.post("http://localhost:3001/api/user/register", { name, email, password });

        const data = res.json();

        if(data === "success"){
            navigate("/login");
        }

    }
    catch(err){
        console.log(err);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Register</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              autoComplete="off"
              name="name"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              autoComplete="off"
              name="email"
              id="email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              autoComplete="off"
              name="password"
              id="password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit">Register</button>
        </form>
        <p className="text">Already have an account?</p>

        <Link to="/login" type="button">
          Login
        </Link>
      </div>
    </div>
  );
}

export default Signup;