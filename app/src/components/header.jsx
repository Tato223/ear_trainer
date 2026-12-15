import { Link } from "react-router";
import { useAuth } from "../auth_context";
import { useEffect } from "react";
import logo from "../../public/branding/svg/tonicity-header-logo.svg";

export default function Header() {
  const { user, isLoading, logout } = useAuth();

  const checkIsLoggedIn = useEffect(() => {}, [user]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const navLinks = document.querySelector(".nav-links");
    if (mediaQuery.matches) {
      navLinks.classList.add("hidden");
    }
  }, [window.innerWidth]);

  if (isLoading) {
    return null;
  }

  return (
    <header>
      <Link to="/">
        <img
          className="header-logo"
          src="../../public/branding/svg/tonicity-header-logo.svg"
          alt="Tonicity Logo"
          height="48"
        />
      </Link>

      <nav className="nav-container">
        <ul className="nav-links">
          <Link to="/quizzes">Quizzes</Link>
          <Link to="/endless">Endless Mode</Link>
          <Link to="/leaderboard">Leaderboard</Link>
          <Link to="/library">Library</Link>

          {user ? (
            <Link className="user-link" to={`/users/${user?.username}`}>
              <img
                className="user-pfp__header"
                src="https://placehold.co/40"
                alt={`${user.username}'s profile picture`}
              />
            </Link>
          ) : (
            <Link className="signup-link" to="/auth/signup">
              <button className="signup-button">Sign up</button>
            </Link>
          )}
        </ul>

        <button className="mobile-signup-button">
          <Link to="/auth/signup">Sign up</Link>
        </button>
        <button className="hamburger-menu-button" onClick={toggleHamburgerMenu}>
          ☰
        </button>
      </nav>
    </header>
  );
}

function toggleHamburgerMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.toggle("hidden");
}

function hideHamburgerMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.add("hidden");
}

window.matchMedia("(max-width: 769px)").addEventListener("change", (e) => {
  const navLinks = document.querySelector(".nav-links");
  if (navLinks.classList.contains("hidden")) {
    navLinks.classList.remove("hidden");
  }
});

window.matchMedia("(max-width: 768px)").addEventListener("change", (e) => {
  const navLinks = document.querySelector(".nav-links");
  if (navLinks.classList.contains("hidden")) {
    navLinks.classList.add("hidden");
  } else {
    navLinks.classList.remove("hidden");
  }
});
