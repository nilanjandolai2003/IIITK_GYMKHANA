function Navigation({ activeTab, setActiveTab }) {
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

  return (
    <>
      <nav className="navigation">
        <div className="nav-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <style jsx>{`
        .navigation {
          background: rgba(255, 255, 255, 0.9);
          padding: 1rem 0;
        }

        .nav-tabs {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          gap: 0.5rem;
          padding: 0 2rem;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .nav-tab {
          background: transparent;
          border: none;
          padding: 0.8rem 1.5rem;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          color: #555;
          border-radius: 8px;
          transition: all 0.3s;
        }

        .nav-tab:hover {
          background: rgba(102, 126, 234, 0.1);
          color: #667eea;
        }

        .nav-tab.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
      `}</style>
    </>
  );
}

export default Navigation;