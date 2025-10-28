import React, { useState } from 'react';
// Import Components
import AuthPage from './components/Auth/AuthPage.jsx'; // Added .jsx
import DoctorHome from './components/Doctor/DoctorHome.jsx'; // Added .jsx
import AddNewPrescription from './components/Doctor/AddNewPrescription.jsx'; // Added .jsx
import SafetyCheck from './components/Doctor/SafetyCheck.jsx'; // Added .jsx
// Import Utilities
import { handleMessage } from './components/Shared/Utilities.js'; // Added .js

function App() {
  // State for Role-based access and internal routing
  const [userRole, setUserRole] = useState(null); // null, 'Doctor', 'Patient', 'Pharmacist'
  const [currentView, setCurrentView] = useState('auth'); // 'auth', 'home', 'add-new', 'safety-check'
  
  // State to hold data between steps
  const [prescriptionData, setPrescriptionData] = useState(null); 
  
  // State for success message feedback (passed to DoctorHome)
  const [successMessage, setSuccessMessage] = useState(null);

  // Conditional Rendering based on View
  const renderView = () => {
    if (!userRole || currentView === 'auth') {
      return <AuthPage setUserRole={(role) => { setUserRole(role); setCurrentView('home'); }} />;
    }

    // Role-Based Dashboards are now contained within a standard container
    return (
        <div className="container mt-4 mb-5">
            <div className="d-flex justify-content-end mb-3">
                {userRole && (
                    <button 
                        className="btn btn-outline-danger btn-sm rounded-pill fw-semibold" 
                        onClick={() => { setUserRole(null); setCurrentView('auth'); setPrescriptionData(null); }}
                    >
                        Logout ({userRole})
                    </button>
                )}
            </div>
            <div className="py-3">
                {userRole === 'Doctor' ? (
                    (() => {
                        switch (currentView) {
                            case 'home':
                                return <DoctorHome setCurrentView={setCurrentView} setSuccessMessage={setSuccessMessage} successMessage={successMessage} />;
                            case 'add-new':
                                return <AddNewPrescription setCurrentView={setCurrentView} setPrescriptionData={setPrescriptionData} />;
                            case 'safety-check':
                                if (!prescriptionData) {
                                    handleMessage("Error: Prescription data lost. Starting new form.", 'danger');
                                    setCurrentView('add-new');
                                    return null;
                                }
                                return <SafetyCheck setCurrentView={setCurrentView} prescriptionData={prescriptionData} setSuccessMessage={setSuccessMessage} />;
                            default:
                                return <DoctorHome setCurrentView={setCurrentView} setSuccessMessage={setSuccessMessage} successMessage={successMessage} />;
                        }
                    })()
                ) : (
                    // Placeholder for Patient and Pharmacist portals
                    <div className="text-center p-5 card shadow-lg rounded-3 animate__animated animate__fadeIn">
                        <h2 className="text-warning mb-4 fw-bold">Portal for {userRole} is Under Construction!</h2>
                        <p>You have successfully logged in as a **{userRole}**.</p>
                        <button className="btn btn-secondary mt-3 rounded-pill" onClick={() => { setUserRole(null); setCurrentView('auth'); }}>
                            &larr; Logout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
  };

  return (
    <div style={{ fontFamily: 'Inter, sans-serif' }}>
      <style>{`
        /* Custom styles for hover effects and shadows */
        .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
        .shadow-sm-hover:focus, .shadow-sm-hover:hover {
            box-shadow: 0 0 0 0.25rem rgba(0, 123, 255, 0.25);
            transition: box-shadow 0.2s;
        }
        .dashboard-btn-hover:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15) !important;
            transition: all 0.2s ease-in-out;
        }
        /* Minimal animation library setup (using standard CSS classes) */
        .animate__animated { animation-duration: 0.5s; }
        .animate__fadeIn { animation-name: fadeIn; }
        .animate__fadeInRight { animation-name: fadeInRight; }
        .animate__fadeInLeft { animation-name: fadeInLeft; }
        .animate__fadeOutUp { animation-name: fadeOutUp; }
        .animate__pulse { animation-name: pulse; animation-duration: 1s; animation-iteration-count: infinite; }
        .animate__bounceIn { animation-name: bounceIn; }
        .animate__shakeX { animation-name: shakeX; }
        
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeInRight { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeInLeft { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeOutUp { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(-20px); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.02); } }
        @keyframes bounceIn { 0%, 20%, 40%, 60%, 80%, 100% { animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); } 0% { opacity: 0; transform: scale3d(0.3, 0.3, 0.3); } 20% { transform: scale3d(1.1, 1.1, 1.1); } 40% { transform: scale3d(0.9, 0.9, 0.9); } 60% { opacity: 1; transform: scale3d(1.03, 1.03, 1.03); } 80% { transform: scale3d(0.97, 0.97, 0.97); } 100% { opacity: 1; transform: scale3d(1, 1, 1); } }
        @keyframes shakeX { 0%, 100% { transform: translateX(0); } 10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); } 20%, 40%, 60%, 80% { transform: translateX(10px); } }
      `}</style>
      
      {renderView()}
    </div>
  );
}

export default App;
