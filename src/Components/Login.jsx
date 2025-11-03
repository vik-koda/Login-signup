import React, { useState } from 'react'
import './Login.css';
import unlock from '../assets/unlock.png';
import user from '../assets/user.png';
import email from '../assets/email.png';


const Login = () => {
  const [action, setAction]=useState('Sign up');
  return (
    <div className="container">
      <div className="sign-up">{action}</div>
      {action === "Login" ? (
        <div></div>
      ) : (
        <div className="input-container">
          <img src={user} alt="" />
          <input type="text" placeholder="Name" required />
        </div>
      )}

      <div className="input-container">
        <img src={email} alt="" />
        <input type="email" placeholder="E-mail" required />
      </div>
      <div className="input-container">
        <img src={unlock} alt="" />
        <input type="Password" placeholder="Password" required />
      </div>
      <div className="input-container">
        <img src={unlock} alt="" />
        <input
          type="Password"
          className="input"
          placeholder="Confirm password"
          required
        />
      </div>
      <div className="btn-container">
        <botton
          className={action === "Login" ? "btn gray" : "btn"}
          onClick={() => {
            setAction("Sign up");
          }}
        >
          Sign up
        </botton>
        <botton
          className={action === "Sign up" ? "btn login gray" : "btn login"}
          onClick={() => {
            setAction("Login");
          }}
        >
          Login
        </botton>
      </div>
    </div>
  );
}

export default Login
