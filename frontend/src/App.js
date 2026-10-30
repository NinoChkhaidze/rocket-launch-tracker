/*
Nino (Nintsi) Chkhaidze
October 30, 2026
Phase 4
IT302, 001 Section
nc582@njit.edu
*/
import './App.css';
import { Routes, Route, NavLink } from "react-router-dom";
import React, { useState } from "react";

import Launch from './components/Launch';
import LaunchesList from './components/LaunchesList';
import "bootstrap/dist/css/bootstrap.min.css";

import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

function App() {
  
  const [user, setUser] = useState(false);

  function login() {
    setUser(true);
  }

  function logout() {
    setUser(false);
  }

  return (
    <div className="App">
      <Navbar bg="light" expand="lg">
        <Navbar.Brand>Launches</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/launches">
              Launches
            </Nav.Link>

            {user ? (
              <Nav.Link onClick={logout}>Logout User</Nav.Link>
            ) : (
              <Nav.Link onClick={login}>Login</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Routes>
        <Route path="/" element={<LaunchesList />} />
        <Route path="/launches" element={<LaunchesList />} />
        <Route path="/launches/:id" element={<Launch />} />
      </Routes>
    </div>
  );
  
}

export default App;
