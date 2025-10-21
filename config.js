// Configuration file for MikroMedia Website
// This file stores configuration for NoCodeAPI and other settings

const CONFIG = {
    // NoCodeAPI Google Sheets Integration
    // Get your endpoint from: https://nocodeapi.com/
    // Instructions in .env.example file
    nocodeapi: {
        // Replace this with your actual NoCodeAPI endpoint
        googleSheetsUrl: 'https://v1.nocodeapi.com/harshitig/google_sheets/dinUsfoXUKzditbN?tabId=Sheet1',
        // Set to true when you've configured your NoCodeAPI endpoint
        enabled: true
    },
    
    // Contact form settings
    contactForm: {
        successMessage: 'Thank you! Your message has been sent successfully. We will get back to you soon.',
        errorMessage: 'Oops! An error occurred and your message could not be sent. Please try again.',
        requiredFields: ['name', 'email', 'message']
    },
    
    // Website information
    site: {
        email: 'contact@mikromedia.in',
        phone: '+91 7065145388',
        address: '2432 Sector 62, Faridabad, Haryana'
    }
};

// Make CONFIG available globally
window.APP_CONFIG = CONFIG;

