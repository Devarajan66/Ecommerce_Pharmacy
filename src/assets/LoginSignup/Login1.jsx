import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login1.css';
import Footer from '../Footer/Footer.jsx';
import bg_pic1 from './bg_pic1.jpg';

const Login1 = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
        <img className='lg1'
    src={bg_pic1}
    alt="bg_pic"
    style={{
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      position: 'absolute',
      top: 0,
      left: 0,
      zIndex: 1,
    }}
  />
    <div className="login-container">
        

      <div className="login-box">
        <h2 style={{color : 'white' , fontWeight : '900'}}>{isLogin ? 'Login' : 'Sign Up'}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <label style={{textAlign : 'left' , color : 'white' , fontWeight : '700'}}>Email</label>
              <input type="email" placeholder="Enter your email" required />
            </div>
          )}

          <div className="input-group">
            <label style={{textAlign : 'left' , color : 'white' , fontWeight : '700'}}>Username</label>
            <input type="text" placeholder="Enter your username" required />
          </div>

          <div className="input-group">
            <label style={{textAlign : 'left' , color : 'white' , fontWeight : '700'}}>Password</label>
            <div className="password-row">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="show-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button type="submit" className="submit-btn">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>

          <div className="form-footer">
            {isLogin ? (
              <p style={{textAlign : 'left' , color : 'white' , fontWeight : '700'}}>
                Don't have an account?{' '}
                <a href="#"  className="tg1" onClick={toggleForm}>
                  Sign Up
                </a>
              </p>
            ) : (
              <p style={{textAlign : 'left' , color : 'white' , fontWeight : '700'}}>
                Already have an account?{' '}
                <a href="#" className="tg1" onClick={toggleForm}>
                  Login
                </a>
              </p>
            )}
            <a href="#" className="forgot-link">
              Forgot Password?
            </a>
          </div>
        </form>
      </div>

      </div>
      
    </div>
  );
};

export default Login1;
