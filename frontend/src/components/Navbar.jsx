import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Navbar() {
  return (
    <>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes glow {
            0% { box-shadow: 0 0 5px rgba(42, 82, 152, 0.5); }
            50% { box-shadow: 0 0 20px rgba(42, 82, 152, 0.8), 0 0 30px rgba(126, 139, 163, 0.6); }
            100% { box-shadow: 0 0 5px rgba(42, 82, 152, 0.5); }
          }

          .navbar-brand {
            animation: fadeIn 1s ease-out;
            font-family: 'Orbitron', sans-serif; /* Futuristic font, ensure it's loaded */
          }

          .navbar {
            background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
            border-bottom: 1px solid rgba(42, 82, 152, 0.3);
            backdrop-filter: blur(10px);
            animation: glow 3s infinite;
          }

          .nav-link {
            position: relative;
            transition: all 0.3s ease;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 1px;
          }

          .nav-link::before {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            width: 0;
            height: 2px;
            background: linear-gradient(90deg, #7e8ba3, #2a5298);
            transition: all 0.3s ease;
            transform: translateX(-50%);
          }

          .nav-link:hover {
            color: #7e8ba3 !important;
            transform: translateY(-2px);
            text-shadow: 0 0 10px rgba(126, 139, 163, 0.8);
          }

          .nav-link:hover::before {
            width: 100%;
          }

          .navbar-toggler {
            background: linear-gradient(45deg, #2a5298, #7e8ba3);
            border-radius: 50%;
            transition: all 0.3s ease;
          }

          .navbar-toggler:hover {
            transform: scale(1.1);
            box-shadow: 0 0 15px rgba(42, 82, 152, 0.6);
          }

          .navbar-toggler-icon {
            background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba%28255, 255, 255, 0.8%29' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='m4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
          }

          .text-gradient {
            background: linear-gradient(90deg, #7e8ba3, #2a5298, #00d4ff);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }

          .hover-futuristic {
            /* Additional hover class if needed, but handled in nav-link */
          }

          @media (max-width: 991px) {
            .navbar-nav {
              text-align: center;
              margin-top: 20px;
            }
            .nav-link {
              margin-bottom: 10px;
            }
          }
        `}
      </style>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-lg">
        <div className="container">
          <Link className="navbar-brand fs-3 fw-bold text-gradient" to="/" style={{ background: 'linear-gradient(90deg, #7e8ba3, #2a5298, #00d4ff)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            LevelUpAI
          </Link>
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto gap-3">
              <li className="nav-item">
                <Link className="nav-link text-light px-3 py-2 rounded-pill hover-futuristic" to="/upload">
                  Upload
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-light px-3 py-2 rounded-pill hover-futuristic" to="/recommendations">
                  Recommendations
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
