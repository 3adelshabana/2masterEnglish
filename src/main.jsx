import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';
import { initializeMockData } from '@/lib/mockData';

// Initialize demo data
initializeMockData();

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
);