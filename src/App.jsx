import { useState } from "react";
import "./App.css";

import Navbar from "./Components/Navbar";
import DashboardCard from "./Components/DashboardCard";
import ComplaintModal from "./Components/ComplaintModal";
import LoginModal from "./Components/LoginModal";
import InstitutionModal from "./Components/InstitutionModal";

function App() {
  const [showComplaint, setShowComplaint] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showInstitution, setShowInstitution] = useState(false);

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <Navbar
        onLogin={() => setShowLogin(true)}
      />


      {/* ================= HERO SECTION ================= */}

      <section className="hero" id="home">

        <div className="hero-content">

          <div className="hero-badge">
            ✦ Smart campus management
          </div>

          <h1>
            Make your campus
            <br />
            <span>better, together.</span>
          </h1>

          <p>
            Report campus problems, track their progress,
            and connect with the right staff. CampusFix makes
            your institution smarter and more responsive.
          </p>


          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => setShowComplaint(true)}
            >
              Report an Issue →
            </button>

            <button
  className="secondary-btn"
  onClick={() => setShowInstitution(true)}
>
  Register Institution
</button>
          </div>

        </div>


        {/* Dashboard component */}

        <div className="hero-visual">
          <DashboardCard />
        </div>

      </section>


      {/* ================= TRUSTED SECTION ================= */}

      <section className="trusted" id="institutions">

        <p>DESIGNED FOR EVERY INSTITUTION</p>

        <div className="institution-types">

          <div>🏫 Schools</div>

          <div>🎓 Colleges</div>

          <div>🏛️ Universities</div>

          <div>📚 Institutes</div>

        </div>

      </section>


      {/* ================= HOW IT WORKS ================= */}

      <section
        className="how-section"
        id="how-it-works"
      >

        <div className="section-heading">

          <span className="section-badge">
            HOW IT WORKS
          </span>

          <h2>
            From problem to solution,
            <span> effortlessly.</span>
          </h2>

          <p>
            CampusFix connects students, staff and
            administrators in one simple workflow.
          </p>

        </div>


        <div className="steps">

          {/* Step 1 */}

          <div className="step">

            <div className="step-number">
              01
            </div>

            <div className="step-icon">
              📝
            </div>

            <h3>
              Report
            </h3>

            <p>
              Students report a problem with its
              location and description.
            </p>

          </div>


          <div className="step-line"></div>


          {/* Step 2 */}

          <div className="step">

            <div className="step-number">
              02
            </div>

            <div className="step-icon">
              👨‍🔧
            </div>

            <h3>
              Resolve
            </h3>

            <p>
              Administrators assign the issue to
              the right staff member.
            </p>

          </div>


          <div className="step-line"></div>


          {/* Step 3 */}

          <div className="step">

            <div className="step-number">
              03
            </div>

            <div className="step-icon">
              ✅
            </div>

            <h3>
              Track
            </h3>

            <p>
              Students receive updates and track
              their complaint.
            </p>

          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}

      <section
        className="features-section"
        id="features"
      >

        <div className="section-heading">

          <span className="section-badge">
            POWERFUL FEATURES
          </span>

          <h2>
            Everything your campus
            <span> needs.</span>
          </h2>

          <p>
            Simple tools to make your campus
            better and more responsive.
          </p>

        </div>


        <div className="feature-grid">

          <div className="feature-card">

            <div className="feature-icon">
              📍
            </div>

            <h3>
              Location-based reporting
            </h3>

            <p>
              Quickly identify exactly where
              a problem exists.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              📊
            </div>

            <h3>
              Smart dashboard
            </h3>

            <p>
              Get a clear overview of campus
              issues and pending work.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              🔔
            </div>

            <h3>
              Real-time updates
            </h3>

            <p>
              Keep students informed about
              their complaint status.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              🏫
            </div>

            <h3>
              Multi-institution
            </h3>

            <p>
              Manage different schools,
              colleges and universities.
            </p>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="cta-section">

        <div className="cta-content">

          <div className="cta-icon">
            🏫
          </div>

          <h2>
            Ready to improve your campus?
          </h2>

          <p>
            Join CampusFix and give your students
            and staff a better way to solve problems.
          </p>

          <button className="white-btn">
            Register Your Institution →
          </button>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <div className="footer-brand">

          <h3>
            Campus<span>Fix</span>
          </h3>

          <p>
            Making campuses smarter, safer
            and more responsive.
          </p>

        </div>


        <div className="footer-links">

          <a href="#home">
            Home
          </a>

          <a href="#features">
            Features
          </a>

          <a href="#how-it-works">
            How it works
          </a>

        </div>


        <p className="copyright">
          © 2026 CampusFix. All rights reserved.
        </p>

      </footer>


      {/* ================= COMPLAINT MODAL ================= */}

      {showComplaint && (
        <ComplaintModal
          onClose={() => setShowComplaint(false)}
        />
      )}


      {/* ================= LOGIN MODAL ================= */}

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
        />
      )}
      {showInstitution && (
  <InstitutionModal
    onClose={() => setShowInstitution(false)}
  />
)}

    </div>
  );
}

export default App;