import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

// Transparent over a hero photo, solid after scrolling or on pages without one.
function Navbar({ user, logout }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  // The home and mission pages start with a photo.
  const overPhoto = pathname === "/" || /^\/launches(\/[^/]+)?\/?$/.test(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header className={`navbar ${overPhoto && !scrolled ? "" : "navbar--solid"}`}>
      <nav className="navbar__inner" aria-label="Main">
        <Link to="/launches" className="navbar__logo">Launch Tracker</Link>
        <div className="navbar__links">
          <NavLink to="/launches" className="navbar__link">Launches</NavLink>
          {user ? (
            <>
              <span className="navbar__user">{user.name}</span>
              <button type="button" className="link-button" onClick={logout}>Log out</button>
            </>
          ) : (
            <NavLink to="/login" className="navbar__link">Log in</NavLink>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
