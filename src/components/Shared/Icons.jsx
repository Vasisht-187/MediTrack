import React from 'react';
import { PRIMARY_COLOR } from './Utilities.js';

// --- INLINE SVG ICONS ---

export const IconStethoscope = ({ className = "me-2", size = "3em", color = PRIMARY_COLOR }) => (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 12h-2a2 2 0 0 1-2-2V4h-4v6a2 2 0 0 1-2 2H4c-1.1 0-2 .9-2 2v6h20v-6c0-1.1-.9-2-2-2zM9 4h6M8 22h8"/>
    </svg>
);
export const IconDoctor = ({ className = "me-2" }) => (
    <svg className={className} width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 4c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm1-10V1h-2v7c-.74.15-1.46.39-2.14.71L7 9.87l1.41 1.41c.69-.35 1.42-.58 2.21-.71V12h3v-.43c.79-.13 1.52-.36 2.21-.71L17 9.87l-1.86-1.16c-.68-.32-1.4-.56-2.14-.71z"/>
    </svg>
);
export const IconSyringe = ({ className = "me-2" }) => (
    <svg className={className} width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21 21.05l-4-4v-1.79l.52-.52c.28-.28.59-.5.85-.68l-1.02-1.02c-.37.16-.73.28-1.1.36l-2.02-2.02 3.54-3.54 1.41 1.41-3.54 3.54 1.77 1.77 1.41 1.41-1.41 1.41-1.77-1.77-3.54 3.54-1.41-1.41 3.54-3.54-2.02-2.02c.08-.37.2-.73.36-1.1L8.52 7.52l-.52.52h-1.79l-4-4V1l2-2h4l4 4-2 2zm-7.95-6.95L8 10l-1.41 1.41L12.05 16l-1.41 1.41L8 14.83l-1.41 1.41L12.05 21z"/>
    </svg>
);
export const IconPills = ({ className = "me-2" }) => (
    <svg className={className} width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M11 9c0-.55-.45-1-1-1H7v2h3c.55 0 1-.45 1-1zm6-3h-3c-.55 0-1 .45-1 1v2h4V6zm-5 8c0 .55.45 1 1 1h3v-2h-3c-.55 0-1 .45-1 1zm-4-3v4h3c.55 0 1-.45 1-1v-2c0-.55-.45-1-1-1H8zM7 3h10v2h-2c-1.1 0-2 .9-2 2v2H7V3zm10 16h-4v-2h4v2zM5 13h4v4H5v-4zm6 6h2v-2h-2v2zm-2-2H7v-2h2v2z"/>
    </svg>
);
export const IconCheck = ({ className = "me-2" }) => (
    <svg className={className} width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
    </svg>
);
export const IconWarning = ({ className = "me-2" }) => (
    <svg className={className} width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
    </svg>
);
export const IconTrash = ({ className = "me-2" }) => (
    <svg className={className} width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
    </svg>
);
export const IconArrowRight = ({ className = "me-2" }) => (
    <svg className={className} width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
    </svg>
);
export const IconUser = ({ className = "me-2" }) => (
    <svg className={className} width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
);
