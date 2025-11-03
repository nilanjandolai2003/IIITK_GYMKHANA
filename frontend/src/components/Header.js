import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import AdminLogin from './AdminLogin';
import AdminPanel from './AdminPanel';

function Header({ activeTab, setActiveTab }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [showLogin, setShowLogin] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'events', label: 'Events' },
    { id: 'clubs', label: 'Clubs' },
    { id: 'awards', label: 'Awards' },
    { id: 'members', label: 'Members' },
    { id: 'election', label: 'Election' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleAdminClick = () => {
    if (isAuthenticated) {
      setShowPanel(true);
    } else {
      setShowLogin(true);
    }
  };

  return (
    <>
      <header className="header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo"> 
              <img src="/logo.jpg" alt="IIITK Gymkhana Logo" />
            </div>
            <div className="logo-text">GYMKHANA</div>
          </div>
          
          <nav className="nav-tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label.toUpperCase()}
              </button>
            ))}
          </nav>

          <button className="admin-btn" onClick={handleAdminClick}>
            ADMIN PANEL
          </button>
        </div>
      </header>

      <style jsx>{`
        .header {
          background: rgba(255, 255, 255, 0.95);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .header-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
          flex-wrap: nowrap;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-shrink: 0;
        }

        .logo {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        .logo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
        }

        .site-title {
          font-size: 1.8rem;
          color: #333;
          font-weight: 700;
        }

        .nav-tabs {
          display: flex;
          gap: 0.5rem;
          flex-wrap: nowrap;
          flex: 1;
          justify-content: center;
          overflow-x: auto;
        }

        .nav-tab {
          background: transparent;
          border: none;
          padding: 0.7rem 1.2rem;
          cursor: pointer;
          font-size: 0.95rem;
          font-weight: 600;
          color: #555;
          border-radius: 8px;
          transition: all 0.3s;
          white-space: nowrap;
        }

        .nav-tab:hover {
          background: rgba(102, 126, 234, 0.1);
          color: #667eea;
        }

        .nav-tab.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .admin-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 0.7rem 1.5rem;
          border-radius: 25px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          transition: transform 0.2s;
          flex-shrink: 0;
          white-space: nowrap;
        }

        .admin-btn:hover {
          transform: scale(1.05);
        }

        @media (max-width: 1200px) {
          .nav-tab {
            padding: 0.6rem 1rem;
            font-size: 0.9rem;
          }
          
          .logo {
            width: 50px;
            height: 50px;
          }
          
          .site-title {
            font-size: 1.5rem;
          }
        }

        @media (max-width: 768px) {
          .site-title {
            font-size: 1.4rem;
          }

          .logo {
            width: 50px;
            height: 50px;
          }

          .nav-tab {
            padding: 0.6rem 1rem;
            font-size: 0.9rem;
          }

          .admin-btn {
            padding: 0.6rem 1.2rem;
            font-size: 0.9rem;
          }
        }
      `}</style>

      {showLogin && <AdminLogin onClose={() => setShowLogin(false)} />}
      {showPanel && <AdminPanel onClose={() => setShowPanel(false)} />}
    </>
  );
}

export default Header;