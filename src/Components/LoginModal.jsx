import { useState } from "react";
import "./LoginModal.css";

function LoginModal({ onClose }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");


  const handleLogin = (e) => {

    e.preventDefault();

    console.log({
      username,
      password
    });

    alert("Login button clicked!");

  };


  return (
    <div className="login-overlay">

      <div className="login-modal">

        {/* Close */}

        <button
          className="login-close"
          onClick={onClose}
        >
          ✕
        </button>


        {/* Icon */}

        <div className="login-icon">
          🏫
        </div>


        <h2>
          Welcome Back!
        </h2>

        <p className="login-subtitle">
          Login to your CampusFix account
        </p>


        {/* FORM */}

        <form onSubmit={handleLogin}>

          {/* Username */}

          <div className="login-field">

            <label>
              Username
            </label>

            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              required
            />

          </div>


          {/* Password */}

          <div className="login-field">

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

          </div>


          {/* Options */}

          <div className="login-options">

            <label>

              <input
                type="checkbox"
              />

              Remember me

            </label>

            <a href="#">
              Forgot Password?
            </a>

          </div>


          {/* Login */}

          <button
            type="submit"
            className="login-submit"
          >
            Login →
          </button>

        </form>


        {/* Register */}

        <p className="login-register">

          Don't have an account?

          <a href="#">
            {" "}Create Account
          </a>

        </p>

      </div>

    </div>
  );
}

export default LoginModal;