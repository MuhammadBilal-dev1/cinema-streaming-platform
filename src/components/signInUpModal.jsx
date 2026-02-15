import React, { useState } from 'react';
import './signInUpModal.css';

const Modal = ({ show, toggle }) => {
  const [isSignUp, setIsSignUp] = useState(false);

  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={toggle}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={toggle}>&times;</span>
        
        <h2>{isSignUp ? "Create Account" : "Sign In"}</h2>
        
        <form>
          {isSignUp && (
            <div className="input-group">
              <input type="text" placeholder="Full Name" required />
            </div>
          )}
          <div className="input-group">
            <input type="email" placeholder="Email Address" required />
          </div>
          <div className="input-group">
            <input type="password" placeholder="Password" required />
          </div>
          <button type="submit" className="submit-btn">
            {isSignUp ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="switch-text">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}
          <span onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? " Login here" : " Register here"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Modal;