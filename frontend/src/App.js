/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import './App.css';
import { Routes, Route, NavLink } from "react-router-dom";
import React, { useState } from "react";
import Login from './components/login';

import Launch from './components/Launch';
import LaunchesList from './components/LaunchesList';
import "bootstrap/dist/css/bootstrap.min.css";

import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import AddComment from './components/AddComment';

function App() {
  
  const [user, setUser] = useState(null);

  function login(user) {
    setUser(user);
  }

  function logout() {
    setUser(null);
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
              <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Routes>
        <Route path="/" element={<LaunchesList />} />
        <Route path="/launches" element={<LaunchesList />} />
        <Route path="/launches/:id" element={<Launch user={user} />} />
        <Route path="/login" element={<Login login={login} />} />
        <Route path="/launches/:id/comment" element={<AddComment user={user} />} />
      </Routes>

    </div>
  );
  
}

export default App;
