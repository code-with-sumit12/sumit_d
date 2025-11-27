import React, { useState } from 'react';
import './LoginSignup.css';
import personIcon from '../Assets/persson.png';
import emailIcon from '../Assets/email.png';
import passwordIcon from '../Assets/passward.png';

export default function LoginSignup() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignUp) {
      console.log("Sign Up:", formData);
      alert(`Welcome ${formData.name}, your account has been created!`);
    } else {
      console.log("Login:", formData);
      alert(`Welcome back, ${formData.email}!`);
    }
  };

  return (
    <div className="loginSignup-container">
      <div className="form-box">
        <h2>{isSignUp ? "Sign Up" : "Login"}</h2>

        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="input-box">
              <img src={personIcon} alt="user" className="icon" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="input-box">
            <img src={emailIcon} alt="email" className="icon" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <img src={passwordIcon} alt="password" className="icon" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn">
            {isSignUp ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="toggle-text">
          {isSignUp ? "Already have an account?" : "Don’t have an account?"}
          <span onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? " Login here" : " Sign up here"}
          </span>
        </p>
      </div>
    </div>
  );
}
