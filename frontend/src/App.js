/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import Container from "react-bootstrap/Container"; 
import './App.css';
import { Routes, Route, NavLink } from "react-router-dom";
import React, { useState } from "react";
import Login from './components/login';

import Button from "react-bootstrap/Button";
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
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
        <Navbar.Brand className="fw-bold fs-4"> 🚀 Launch Tracker</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto fs-5 gap-3">
            <Nav.Link as={NavLink} to="/launches">
              Launches
            </Nav.Link>
            {!user && <Nav.Link as={NavLink} to="/login">Login</Nav.Link>}

          </Nav>

          {user && (
          <Nav className="fs-5 gap-3 align-items-center">
            <Navbar.Text className="text-light">{user.name}</Navbar.Text>
            <Button variant="outline-light" size="sm" onClick={logout}>Logout</Button>
          </Nav>
          )}

        </Navbar.Collapse>
        </Container>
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
