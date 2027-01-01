/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import './App.css';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import MissionPage from './components/MissionPage';
import AddComment from './components/AddComment';
import Login from './components/login';

function App() {
  const [user, setUser] = useState(null);
  const { pathname } = useLocation();

  // Start each new page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Navbar user={user} logout={() => setUser(null)} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/launches" element={<HomePage />} />
        <Route path="/launches/:id" element={<MissionPage user={user} />} />
        <Route path="/login" element={<Login user={user} login={setUser} />} />
        <Route path="/launches/:id/comment" element={<AddComment user={user} />} />
      </Routes>
    </>
  );
}

export default App;
