import { useState } from "react";
import "./Account.css"

function Account() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="account-page">
      <div className="account-box">

        <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>
        <p className="account-subtitle">
          {isLogin
            ? "Login to continue shopping"
            : "Sign up and explore premium collections"}
        </p>

        {!isLogin && (
          <input type="text" placeholder="Full Name" />
        )}

        <input type="email" placeholder="Email Address" />

        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
          />
          <span
            className="show-pass"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        {isLogin && (
          <p className="forgot-password">
            Forgot Password?
          </p>
        )}

        <button className="account-btn">
          {isLogin ? "Login" : "Create Account"}
        </button>

        <div className="divider">
          <span>or</span>
        </div>

        <button className="google-btn">
          Continue with Google
        </button>

        <p
          onClick={() => setIsLogin(!isLogin)}
          className="toggle-text"
        >
          {isLogin
            ? "Don't have an account? Sign Up"
            : "Already have an account? Login"}
        </p>

      </div>
    </div>
  );
}

export default Account;