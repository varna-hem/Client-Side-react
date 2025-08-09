import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = ({ setIsLoggedIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "glam@gmail.com" && password === "glam@") {
      localStorage.setItem("isLoggedIn", "true");
      setIsLoggedIn(true);
      toast.success("Login successful!");
      navigate("/home");
    } else {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Welcome To Glam Studio</h2>
        <p className="tagline">Your beauty, our duty</p>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        <div className="footer">
          <Link to="/forgot">Forgot Password?</Link>
          <p className="signup-link">
            Don’t have an account?{" "}
            <Link to="/signup">Create New Account</Link>
          </p>
        </div>
      </form>

      <div
        className="background-panel"
        style={{ backgroundImage: `url('/back.jpeg')` }}
      ></div>
    </div>
  );
};

export default Login;
