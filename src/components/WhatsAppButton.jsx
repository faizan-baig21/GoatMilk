// src/components/WhatsAppButton.jsx
import React from 'react';
import '../App.css'; // This is where your .whatsapp-button class is

const WhatsAppButton = () => (
  <a
    href="https://wa.me/923146769366"
    className="whatsapp-button"
    target="_blank"
    rel="noopener noreferrer"
  >
    Chat on WhatsApp
  </a>
);

export default WhatsAppButton;
