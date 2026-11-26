import { Link } from "react-router";
import { useAuth } from "../auth_context";
import { useEffect } from "react";
import logo from "../../public/branding/svg/tonicity-header-logo.svg";

/*TODO -> 
- User sidebar with basic options
- PRIVACY POLICY & TOS
*/

export default function Header() {
  const { user, isLoading, logout } = useAuth();

  const checkIsLoggedIn = useEffect(() => {}, [user]);

  if (isLoading) {
    return null;
  }

  return (
    <header>
      <Link to="/">
        <img
          className="header-logo"
          src={logo}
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
            <Link to={`/users/${user?.username}`}>
              <img
                className="user-pfp__header"
                src="https://placehold.co/40"
                alt={`${user.username}'s profile picture`}
              />
            </Link>
          ) : (
            <Link to="/auth/signup">
              <button className="signup-button">Sign up</button>
            </Link>
          )}
        </ul>
      </nav>
    </header>
  );
}
