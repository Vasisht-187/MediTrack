// --- CONSTANTS ---
export const PRIMARY_COLOR = '#007bff';
export const SUCCESS_COLOR = '#28a745';
export const WARNING_COLOR = '#ffc107';
export const DANGER_COLOR = '#dc3545';
export const INFO_COLOR = '#17a2b8';

// --- INITIAL DATA ---
export const initialMedicine = {
  id: 0,
  name: '',
  dosage: '',
  morning: false,
  afternoon: false,
  night: false,
};

// --- REUSABLE MESSAGE UTILITY (Non-blocking alerts) ---
export const handleMessage = (content, type = 'danger') => {
    const messageBox = document.createElement('div');
    messageBox.className = `alert alert-${type} fixed-top mx-auto mt-4 text-center shadow-lg rounded-3 animate__animated animate__fadeInDown`;
    messageBox.style.cssText = `
        width: fit-content; 
        z-index: 1050; 
        font-weight: bold;
        animation-duration: 0.5s;
    `;
    messageBox.textContent = content;
    document.body.appendChild(messageBox);
    setTimeout(() => {
        messageBox.classList.replace('animate__fadeInDown', 'animate__fadeOutUp');
        setTimeout(() => messageBox.remove(), 500);
    }, 2500);
};
