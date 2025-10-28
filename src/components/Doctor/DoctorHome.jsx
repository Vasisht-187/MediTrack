import React, { useState, useEffect } from 'react';
import { 
    SUCCESS_COLOR, PRIMARY_COLOR, WARNING_COLOR, handleMessage 
} from '../Shared/Utilities.js';
import { 
    IconDoctor, IconSyringe, IconPills, IconCheck 
} from '../Shared/Icons.jsx';

function DoctorHome({ setCurrentView, setSuccessMessage, successMessage }) {
  const [showAlert, setShowAlert] = useState(!!successMessage); 

  useEffect(() => {
    if (successMessage) {
        setShowAlert(true);
        const timer = setTimeout(() => {
            setShowAlert(false);
            setSuccessMessage(null);
        }, 5000);
        return () => clearTimeout(timer);
    }
  }, [successMessage, setSuccessMessage]);

  return (
    <div className="row justify-content-center animate__animated animate__fadeIn">
      <div className="col-lg-10">
        <h2 className="mb-4 text-primary fw-bold"><IconDoctor /> Doctor Dashboard</h2>
        <hr className="mb-4"/>
        
        {showAlert && (
            <div className="alert alert-success alert-dismissible fade show rounded-3 shadow-sm" role="alert">
                **Prescription Added Successfully!!**
                <button type="button" className="btn-close" onClick={() => setShowAlert(false)}></button>
            </div>
        )}

        <div className="d-grid gap-4">
          
          {/* 1. Add new patient's prescription */}
          <button 
            className="btn btn-lg btn-success py-4 shadow-lg rounded-4 text-start dashboard-btn-hover"
            onClick={() => setCurrentView('add-new')}
            style={{ backgroundColor: SUCCESS_COLOR, borderColor: SUCCESS_COLOR }}
          >
            <h4 className='mb-0 fw-bold'><IconSyringe /> Add New Patient's Prescription</h4>
            <p className='mb-0 mt-1 small opacity-75'>Start a new consultation and prescription flow.</p>
          </button>
          
          {/* 2. View existing patients prescription(s) */}
          <button 
            className="btn btn-lg btn-outline-primary py-4 shadow-md rounded-4 text-start dashboard-btn-hover"
            onClick={() => handleMessage('Feature: Navigating to View Prescriptions list.', 'primary')}
            style={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR }}
          >
            <h4 className='mb-0 fw-bold'><IconPills /> View Existing Prescriptions</h4>
            <p className='mb-0 mt-1 small opacity-75'>Review past prescriptions, adherence, and history.</p>
          </button>
          
          {/* 3. Update/Modify patients prescription */}
          <button 
            className="btn btn-lg btn-outline-warning py-4 shadow-md rounded-4 text-start dashboard-btn-hover"
            onClick={() => handleMessage('Feature: Navigating to Search & Modify Prescriptions.', 'warning')}
            style={{ borderColor: WARNING_COLOR, color: WARNING_COLOR }}
          >
            <h4 className='mb-0 fw-bold'><IconCheck /> Update/Modify Prescription</h4>
            <p className='mb-0 mt-1 small opacity-75'>Make changes or renew existing medication orders.</p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default DoctorHome;
