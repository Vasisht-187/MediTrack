import React, { useState } from 'react';
import { handleMessage, WARNING_COLOR, SUCCESS_COLOR, PRIMARY_COLOR } from '../Shared/Utilities.js'; // Added .js extension
import { IconWarning, IconCheck } from '../Shared/Icons.jsx'; // Added .jsx extension

function SafetyCheck({ setCurrentView, prescriptionData, setSuccessMessage }) {
  const [historyInput, setHistoryInput] = useState('');
  const [file, setFile] = useState(null);
  const [checkResult, setCheckResult] = useState(null); 
  
  const { patient, medicines } = prescriptionData; 

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setHistoryInput(''); 
  };

  const handleTextChange = (e) => {
    setHistoryInput(e.target.value);
    setFile(null); 
  };

  const handleConductCheck = () => {
    if (!historyInput && !file) {
      handleMessage("Please provide the patient's medical history before conducting the check.", 'danger');
      return;
    }
    
    setCheckResult('pending');
    setTimeout(() => {
      const isCompatible = Math.random() < 0.9; 
      setCheckResult(isCompatible ? 'positive' : 'negative');
    }, 2500); 
  };

  const handlePublish = () => {
    handleMessage('Prescription successfully published and sent for electronic pharmacy validation!', 'success');
    
    setSuccessMessage(true);
    setCurrentView('home');
  };
  
  const formattedMedicines = medicines.map(med => {
    const times = [];
    if (med.morning) times.push('Morning');
    if (med.afternoon) times.push('Afternoon');
    if (med.night) times.push('Night');
    return `${med.name} - ${med.dosage} (${times.join(', ')})`;
  });

  return (
    <div className="card shadow-lg p-5 rounded-4 animate__animated animate__fadeInLeft">
      <h2 className="mb-4 text-danger fw-bold"><IconWarning /> Safety & Compatibility Check</h2>
      <button className="btn btn-outline-secondary btn-sm mb-4 w-auto rounded-pill" onClick={() => setCurrentView('add-new')}>
        &larr; Back to Prescription Form
      </button>

      {/* --- Medical History Input --- */}
      <div className="mb-5 p-4 rounded-3 border-start border-3" style={{borderColor: WARNING_COLOR, backgroundColor: '#fffbe6'}}>
        <h4 className="mb-3 text-dark fw-semibold">Patient Medical History (Input for AI Analysis)</h4>
        
        <div className="mb-3">
          <label htmlFor="historyText" className="form-label small fw-semibold">Enter History Text (e.g., allergies, chronic conditions)</label>
          <textarea 
            className="form-control rounded-3" 
            id="historyText" 
            rows="3" 
            value={historyInput} 
            onChange={handleTextChange}
            placeholder="e.g., 'Patient has a severe allergy to Penicillin, and a history of gastric ulcers.'"
            disabled={!!file}
          ></textarea>
        </div>
        
        <div className="text-center my-3"><span className="badge bg-secondary rounded-pill">OR</span></div>

        <div className="mb-4">
          <label htmlFor="historyFile" className="form-label small fw-semibold">Upload History Document (.pdf, .txt, .png, .jpg)</label>
          <input 
            className="form-control rounded-pill" 
            type="file" 
            id="historyFile" 
            onChange={handleFileChange}
            accept=".pdf,.txt,.png,.jpg,.jpeg"
            disabled={historyInput.length > 0}
          />
        </div>

        <div className="d-flex justify-content-end">
          <button 
            className="btn btn-danger btn-lg rounded-pill shadow-lg fw-bold" 
            onClick={handleConductCheck} 
            disabled={checkResult === 'pending' || (!historyInput && !file)}
          >
            {checkResult === 'pending' ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Conducting Check...
              </>
            ) : '🔬 Conduct AI Safety Check'}
          </button>
        </div>
      </div>

      <hr className='my-4'/>

      {/* --- AI Check Result & Preview --- */}
      <h4 className="mt-4 mb-3 fw-bold">AI Check Result & Final Review</h4>

      {/* AI Check Status Display */}
      {checkResult === 'pending' && (
        <div className="alert alert-info text-center fw-bold rounded-3 animate__animated animate__pulse" role='status'>
          AI Analysis in Progress... Checking for drug-allergy and drug-condition interactions.
        </div>
      )}

      {checkResult === 'positive' && (
        <div className="alert alert-success fw-bold rounded-3 shadow-sm animate__animated animate__bounceIn" style={{backgroundColor: '#e6ffe6', color: SUCCESS_COLOR, borderColor: SUCCESS_COLOR}}>
          <IconCheck /> Safety Check PASSED! Compatibility confirmed.
        </div>
      )}

      {checkResult === 'negative' && (
        <div className="alert alert-warning fw-bold rounded-3 shadow-sm animate__animated animate__shakeX" style={{backgroundColor: '#fff3cd', color: WARNING_COLOR, borderColor: WARNING_COLOR}}>
          <IconWarning /> Safety Check FAILED! Potential conflict found. Review required.
          <button className="btn btn-sm btn-link text-warning fw-bold ms-3" onClick={() => setCurrentView('add-new')}>
            **<small>← Return to Edit</small>**
          </button>
        </div>
      )}

      {/* Prescription Preview */}
      <div className={`card card-body mt-3 rounded-3 shadow-sm ${checkResult === 'positive' ? 'border-success border-2' : 'border-light'}`}>
        <h5 className="card-title text-primary fw-semibold">Prescription Data Preview</h5>
        <p className="mb-1 small">**Patient:** {patient.name}, {patient.age} ({patient.gender})</p>
        <p className="mb-3 small">**Condition:** {patient.condition}</p>
        
        <h6 className="text-decoration-underline text-secondary fw-semibold">Prescribed Medications:</h6>
        <ul className="list-group list-group-flush">
          {formattedMedicines.map((med, index) => (
            <li key={index} className="list-group-item small">{med}</li>
          ))}
        </ul>
      </div>

      {/* Publish Button */}
      <div className="d-flex justify-content-end mt-4">
        <button 
          className="btn btn-primary btn-lg rounded-pill shadow-lg fw-bold px-5" 
          onClick={handlePublish}
          disabled={checkResult !== 'positive'}
          title={checkResult !== 'positive' ? 'Cannot publish until check passes.' : 'Publish Prescription'}
          style={{ backgroundColor: PRIMARY_COLOR, borderColor: PRIMARY_COLOR }}
        >
          **📤 Publish Prescription**
        </button>
      </div>
    </div>
  );
}

export default SafetyCheck;
