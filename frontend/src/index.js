/*
Nino (Nintsi) Chkhaidze
October 30, 2026
Phase 4
IT302, 001 Section
nc582@njit.edu
*/
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter basename = "/nc582">
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
reportWebVitals();
