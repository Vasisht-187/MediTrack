import React, { useState } from 'react';
import { 
    PRIMARY_COLOR, SUCCESS_COLOR, handleMessage 
} from '../Shared/Utilities.js';
import { 
    IconStethoscope, IconUser, IconDoctor, IconArrowRight 
} from '../Shared/Icons.jsx';

function AuthPage({ setUserRole }) {
  const [isSignUp, setIsSignUp] = useState(false); 
  const [role, setRole] = useState('Patient'); 

  const handleSubmit = (e) => {
    e.preventDefault();
    
    handleMessage(`Successfully signed ${isSignUp ? 'up' : 'in'} as a ${role}! Redirecting...`, 'info');

    setTimeout(() => {
        setUserRole(role);
    }, 1500);
  };

  // Styles for the Sign In / Sign Up tabs
  const unselectedStyle = {
    backgroundColor: 'white',
    color: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
    borderWidth: '2px',
    fontWeight: '600',
  };
  const selectedStyle = {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
    color: 'white',
    fontWeight: '600',
  };
  
  // Styles for Role selection buttons
  const roleUnselectedStyle = {
    backgroundColor: 'white',
    color: '#6c757d',
    borderColor: '#dee2e6',
    fontWeight: '600',
  };
  const rolePatientSelectedStyle = {
    backgroundColor: SUCCESS_COLOR,
    borderColor: SUCCESS_COLOR,
    color: 'white',
    fontWeight: '600',
  };
  const roleDoctorSelectedStyle = {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
    color: 'white',
    fontWeight: '600',
  };


  return (
    <div 
        className="container-fluid d-flex justify-content-center align-items-center p-4" 
        style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f0f8ff 0%, #e0eaff 100%)', margin: 0, padding: 0 }}
    >
      <div className="card shadow-2xl p-5 border-0 rounded-4 animate__animated animate__fadeIn" style={{ maxWidth: '450px', width: '100%', backgroundColor: 'white', '--bs-card-shadow': '0 10px 30px rgba(0, 0, 0, 0.1)' }}>
        
        <div className="text-center mb-4">
            <div className="p-3 bg-primary-subtle rounded-circle d-inline-block mb-3" style={{ color: PRIMARY_COLOR }}>
                <IconStethoscope size="3em" className="text-primary"/>
            </div>
            <h3 className="fw-bolder mb-1 text-dark">MediTrack</h3>
            <p className="text-secondary small fw-semibold">Smart Prescription & Medication Tracker</p> 
        </div>

        {/* --- Sign In / Sign Up Tabs --- */}
        <div className="btn-group w-100 mb-4 rounded-3 overflow-hidden shadow-sm" role="group">
          <button 
            type="button" 
            className={`btn btn-lg border`}
            onClick={() => setIsSignUp(false)}
            style={!isSignUp ? selectedStyle : unselectedStyle}
          >
            <IconArrowRight className="me-2"/> Sign In
          </button>
          <button 
            type="button" 
            className={`btn btn-lg border`}
            onClick={() => setIsSignUp(true)}
            style={isSignUp ? selectedStyle : unselectedStyle}
          >
            <IconUser className="me-2"/> Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          {/* --- Role Selection (Only on Sign Up) --- */}
          {isSignUp && (
            <div className="mb-4 d-flex justify-content-between">
              <button 
                type="button"
                className={`btn flex-grow-1 me-2 rounded-3 py-2 border-2 ${role === 'Patient' ? 'shadow-sm' : ''}`}
                onClick={() => setRole('Patient')}
                style={role === 'Patient' ? rolePatientSelectedStyle : roleUnselectedStyle}
              >
                <IconUser /> Patient
              </button>
              <button 
                type="button"
                className={`btn flex-grow-1 ms-2 rounded-3 py-2 border-2 ${role === 'Doctor' ? 'shadow-sm' : ''}`}
                onClick={() => setRole('Doctor')}
                style={role === 'Doctor' ? roleDoctorSelectedStyle : roleUnselectedStyle}
              >
                <IconDoctor /> Doctor
              </button>
            </div>
          )}

          {isSignUp && (
            <div className="mb-3">
              <input type="text" className="form-control form-control-lg rounded-3 shadow-sm-hover" required={isSignUp} placeholder="Full Name" />
            </div>
          )}
          
          <div className="mb-3">
            <input type="email" className="form-control form-control-lg rounded-3 shadow-sm-hover" required placeholder="Email" />
          </div>
          
          <div className="mb-3">
            <input type="password" className="form-control form-control-lg rounded-3 shadow-sm-hover" required placeholder="Password" />
          </div>
          
          {isSignUp && (
            <div className="mb-4">
              <input type="date" className="form-control form-control-lg rounded-3 shadow-sm-hover" required={isSignUp} placeholder="Date of Birth" />
            </div>
          )}

          <button type="submit" className="btn btn-primary w-100 btn-lg rounded-3 shadow-lg fw-bold" style={{ backgroundColor: PRIMARY_COLOR, borderColor: PRIMARY_COLOR }}>
            {isSignUp ? `Create Account` : `Sign In`}
          </button>
          
        </form>
      </div>
    </div>
  );
}

export default AuthPage;
