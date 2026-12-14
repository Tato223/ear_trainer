import { Link } from "react-router-dom";

export function HamburgerMenuButton() {
  return (
    <button className="hamburger-menu-button" onClick={toggleHamburgerMenu}>
      ☰
    </button>
  );
}

export function HamburgerMenu() {
  return (
    <div className="hamburger-menu">
      <div className="nav-links-mobile">
        <Link to="/quizzes">Quizzes</Link>
        <Link to="/endless">Endless Mode</Link>
        <Link to="/leaderboard">Leaderboard</Link>
        <Link to="/library">Library</Link>
      </div>
    </div>
  );
}

function toggleHamburgerMenu() {
  const navLinks = document.querySelector(".nav-links");
  const mobileNavLinks = document.querySelector(".nav-links-mobile");

  mobileNavLinks.classList.toggle("active");
  navLinks.classList.toggle("active");
}
