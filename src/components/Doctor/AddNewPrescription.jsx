import React, { useState } from 'react';
import { initialMedicine, handleMessage, PRIMARY_COLOR } from '../Shared/Utilities.js'; // Added .js
import { IconTrash } from '../Shared/Icons.jsx'; // Added .jsx

function AddNewPrescription({ setCurrentView, setPrescriptionData }) {
  const [patient, setPatient] = useState({
    name: '',
    age: '',
    gender: 'Male',
    condition: '',
  });
  const [medicines, setMedicines] = useState([{ ...initialMedicine, id: Date.now() }]);

  const handlePatientChange = (e) => {
    setPatient({ ...patient, [e.target.name]: e.target.value });
  };

  const handleMedicineChange = (id, e) => {
    const { name, value, type, checked } = e.target;
    setMedicines(medicines.map(med => 
      med.id === id ? { ...med, [name]: type === 'checkbox' ? checked : value } : med
    ));
  };

  const addMedicineField = () => {
    setMedicines([...medicines, { ...initialMedicine, id: Date.now() }]);
  };

  const removeMedicineField = (id) => {
    if (medicines.length > 1) {
        setMedicines(medicines.filter(med => med.id !== id));
    } else {
        handleMessage('Cannot remove the last medicine field.', 'warning');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!patient.name || !patient.age || !patient.condition || medicines.length === 0 || !medicines.every(m => m.name && m.dosage && (m.morning || m.afternoon || m.night))) {
        handleMessage('Please fill in all required patient details and ensure every medicine has a name, dosage, and at least one intake time specified.', 'danger');
        return;
    }

    setPrescriptionData({ patient, medicines });
    setCurrentView('safety-check');
  };

  return (
    <div className="card shadow-lg p-5 rounded-4 animate__animated animate__fadeInRight">
      <h2 className="mb-4 text-success fw-bold">📝 Add New Prescription</h2>
      <button className="btn btn-outline-secondary btn-sm mb-4 w-auto rounded-pill" onClick={() => setCurrentView('home')}>
        &larr; Back to Dashboard
      </button>
      
      <form onSubmit={handleSubmit}>
        
        {/* Patient Details (Row) */}
        <div className="bg-light p-4 rounded-3 mb-5 border-start border-3 border-info">
            <h4 className="mb-4 text-info fw-semibold">Patient Information</h4>
            <div className="row g-3">
              <div className="col-md-4">
                <label htmlFor="name" className="form-label small fw-semibold">Patient Name*</label>
                <input type="text" className="form-control rounded-pill" name="name" value={patient.name} onChange={handlePatientChange} required />
              </div>
              <div className="col-md-4">
                <label htmlFor="age" className="form-label small fw-semibold">Age*</label>
                <input type="number" className="form-control rounded-pill" name="age" value={patient.age} onChange={handlePatientChange} required min="1" max="120" />
              </div>
              <div className="col-md-4">
                <label htmlFor="gender" className="form-label small fw-semibold">Gender</label>
                <select className="form-select rounded-pill" name="gender" value={patient.gender} onChange={handlePatientChange}>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="col-12">
                <label htmlFor="condition" className="form-label small fw-semibold">Main Condition*</label>
                <input type="text" className="form-control rounded-pill" name="condition" value={patient.condition} onChange={handlePatientChange} placeholder="e.g., Seasonal Flu, Acute Bronchitis" required />
              </div>
            </div>
        </div>

        {/* Medicine Section */}
        <h4 className="mt-2 mb-3 text-secondary fw-semibold">💊 Medications</h4>
        <p className="text-muted small mb-4">List the prescribed medicines, dosage, and daily intake schedule.</p>

        {medicines.map((med) => (
          <div key={med.id} className="card card-body mb-3 bg-white rounded-3 shadow-sm border-2 border-primary-subtle">
            <div className="row g-3 align-items-center">
              
              <div className="col-md-4 col-12">
                <label className="form-label small text-muted">Medicine Name*</label>
                <input type="text" className="form-control rounded-pill" name="name" value={med.name} onChange={(e) => handleMedicineChange(med.id, e)} placeholder="e.g., Paracetamol" required />
              </div>
              <div className="col-md-3 col-12">
                <label className="form-label small text-muted">Dosage*</label>
                <input type="text" className="form-control rounded-pill" name="dosage" value={med.dosage} onChange={(e) => handleMedicineChange(med.id, e)} placeholder="e.g., 500mg" required />
              </div>
              
              <div className="col-md-4 col-12">
                <label className="form-label small text-muted d-block">Intake Regularity*</label>
                <div className="d-flex flex-wrap gap-2">
                    <div className="form-check form-check-inline form-switch">
                      <input className="form-check-input" type="checkbox" role="switch" name="morning" checked={med.morning} onChange={(e) => handleMedicineChange(med.id, e)} id={`m-m-${med.id}`} />
                      <label className="form-check-label" htmlFor={`m-m-${med.id}`}>Morning</label>
                    </div>
                    <div className="form-check form-check-inline form-switch">
                      <input className="form-check-input" type="checkbox" role="switch" name="afternoon" checked={med.afternoon} onChange={(e) => handleMedicineChange(med.id, e)} id={`m-a-${med.id}`} />
                      <label className="form-check-label" htmlFor={`m-a-${med.id}`}>Afternoon</label>
                    </div>
                    <div className="form-check form-check-inline form-switch">
                      <input className="form-check-input" type="checkbox" role="switch" name="night" checked={med.night} onChange={(e) => handleMedicineChange(med.id, e)} id={`m-n-${med.id}`} />
                      <label className="form-check-label" htmlFor={`m-n-${med.id}`}>Night</label>
                    </div>
                </div>
              </div>

              <div className="col-md-1 col-12 d-flex justify-content-end">
                {medicines.length > 1 && (
                  <button type="button" className="btn btn-outline-danger btn-sm rounded-circle p-2" onClick={() => removeMedicineField(med.id)} title="Remove Medicine">
                    <IconTrash className="m-0" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        <button type="button" className="btn btn-outline-primary mb-4 rounded-pill fw-semibold" onClick={addMedicineField}>
          + Add Another Medicine
        </button>

        <hr className='mt-4 mb-4'/>
        
        <div className="d-flex justify-content-end">
          <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-lg fw-bold px-5" style={{ backgroundColor: PRIMARY_COLOR, borderColor: PRIMARY_COLOR }}>
            ➡️ **Save Changes & Proceed to Safety Check**
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddNewPrescription;
