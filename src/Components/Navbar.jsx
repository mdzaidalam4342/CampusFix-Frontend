import "./Navbar.css";

function Navbar({ onLogin }) {

  const enableDarkMode = () => {
    document.body.classList.add("dark-mode");
  };

  return (
    <header className="navbar">

      {/* LOGO */}
      <div className="logo">
        <div className="logo-icon">
          🏫
        </div>

        <span>
          Campus<span className="logo-highlight">Fix</span>
        </span>
      </div>

      {/* NAVIGATION */}
      <nav className="nav-links">
        <a href="#home">Home</a>

        <a href="#how-it-works">
          How it works
        </a>

        <a href="#features">
          Features
        </a>

        <a href="#institutions">
          For Institutions
        </a>
      </nav>

      {/* BUTTONS */}
      <div className="nav-buttons">

        <button
          className="notification-btn"
          title="Notifications"
        >
          🔔
        </button>

        <button
          className="login-btn"
          onClick={onLogin}
        >
          Login
        </button>

      </div>

    </header>
  );
}

export default Navbar;