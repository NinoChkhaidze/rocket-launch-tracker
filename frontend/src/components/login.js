/*
Name: Nino Chkhaidze
CUD Node.js Data using React.js
Date: November 20, 2026
*/

import { useState } from "react";
import { Link } from "react-router-dom";

function Login({ user, login }) {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !id.trim()) {
      setError("Enter both a username and an ID.");
      return;
    }
    login({ name, id });
  };

  return (
    <main className="container page">
      <div className="form-card">
        {user ? (
          <div role="status">
            <h1>Signed in as {user.name}</h1>
            <p>You can now add comments to launches.</p>
            <Link to="/launches" className="button">View launches</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h1>Log in</h1>
            <label htmlFor="username">Username</label>
            <input id="username" type="text" autoComplete="username" value={name}
              onChange={(e) => setName(e.target.value)} />
            <label htmlFor="userid">ID</label>
            <input id="userid" type="text" value={id} onChange={(e) => setId(e.target.value)} />
            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" className="button">Log in</button>
          </form>
        )}
      </div>
    </main>
  );
}

export default Login;
