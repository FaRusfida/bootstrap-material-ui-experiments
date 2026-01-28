import React, { useState } from 'react';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Login attempt: ${email} | Remember: ${rememberMe ? 'Yes' : 'No'}`);
  };

  return (
    <div 
      className="min-vh-100 d-flex align-items-center justify-content-center py-5"
      style={{ fontFamily: '"Times New Roman", Times, Georgia, serif', backgroundColor: '#f8f9fa' }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5 col-xl-4">
            <div className="card shadow-lg border-0">
              {/* Header */}
              <div className="card-header bg-success text-white text-center py-4">
                <h3 className="mb-0 fw-bold">
                  <i className="bi bi-shield-lock me-2"></i>
                  Secure Login
                </h3>
                <p className="mb-0 opacity-75 small">Welcome back to your dashboard</p>
              </div>
              
              {/* Form Body */}
              <div className="card-body p-4">
                <form onSubmit={handleSubmit} noValidate>

                  {/* Email Field with Label */}
                  <div className="mb-4">
                    <label htmlFor="email" className="form-label fw-bold">
                      Email address
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-white border-success">
                        <i className="bi bi-envelope text-success"></i>
                      </span>
                      <input
                        type="email"
                        className="form-control border-success"
                        id="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Password Field with Label */}
                  <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-bold">
                      Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-white border-warning">
                        <i className="bi bi-lock text-warning"></i>
                      </span>
                      <input
                        type="password"
                        className="form-control border-warning"
                        id="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Remember me + Forgot password */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="remember"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      <label className="form-check-label small" htmlFor="remember">
                        Remember me
                      </label>
                    </div>
                    <a href="#" className="small text-decoration-none text-secondary">
                      Forgot password?
                    </a>
                  </div>

                  {/* Login Button */}
                  <button
                    type="submit"
                    className="btn btn-success btn-lg w-100 mb-3 fw-semibold shadow-sm"
                  >
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    Sign In Securely
                  </button>

                  {/* Google + Guest buttons */}
                  <div className="d-grid gap-2 d-md-flex justify-content-md-between">
                    <button type="button" className="btn btn-outline-warning btn-sm flex-fill">
                      <i className="bi bi-google me-1"></i>Google
                    </button>
                    
                    <button type="button" className="btn btn-secondary btn-sm flex-fill">
                      <i className="bi bi-person me-1"></i>Continue as Guest
                    </button>
                  </div>

                </form>
              </div>

              {/* Small sign-up link at bottom */}
              <div className="card-footer bg-light border-0 text-center py-3">
                <small className="text-muted">
                  Don't have an account?{' '}
                  <a href="#" className="text-success text-decoration-none fw-semibold">
                    Create one now
                  </a>
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;