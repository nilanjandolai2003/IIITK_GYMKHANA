import React from 'react';

function Election() {
  const handleViewResult = () => {
    // Open PDF in new tab
    window.open('/election-results.pdf', '_blank');
  };

  return (
    <>
      <div className="election-container">
        <h1 className="main-title">TSG Elections 2025-2026</h1>
        
        <div className="content-wrapper">
          {/* Main Content - Left/Center */}
          <div className="main-content">
            <div className="info-section">
              <p className="info-text">
                Each year Students' Gymkhana , IIIT Kalyani carries 
                out election to select office bearers from students for smooth conduction 
                of student related activities.
              </p>
              
              <p className="info-text">
                The nomination, approval and voting will be done using digital platform 
                developed by ERP, IIIT Kalyani. The date for Gymkhana Election is as follows:
              </p>

              <div className="election-details">
                <div className="detail-item">
                  <span className="detail-label">Date of Election:</span> 6th October 2025 (Monday)
                </div>
                <div className="detail-item">
                  <span className="detail-label">Time of Election:</span> 10:00 AM to 5:00 PM
                </div>
                <div className="detail-item">
                  <span className="detail-label">Venue:</span> Lab202 , IIIT Kalyani
                </div>
                <div className="detail-item">
                  <span className="detail-label">Platform:</span> Institute ERP
                </div>
              </div>

              <div className="note-section">
                <span className="note-label">Note:</span> Remember to keep your ID card, ERP password 
                with you when you go for voting!
              </div>
            </div>
          </div>

          {/* Notices Section - Right Side */}
          <div className="notices-sidebar">
            <div className="notices-section">
              <h2 className="notices-title">Notices:</h2>
              
              <div className="result-box">
                <span className="result-text">Elections 2025-2026 Results</span>
                <button className="view-result-btn" onClick={handleViewResult}>
                  VIEW RESULT
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{marginLeft: '6px'}}>
                    <path d="M12 4L4 12M12 4H6M12 4V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              <div className="result-box">
                <span className="result-text">Final List of Nominations(2025-26)</span>
                <button className="view-result-btn" onClick={handleViewResult}>
                  VIEW LIST
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{marginLeft: '6px'}}>
                    <path d="M12 4L4 12M12 4H6M12 4V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              <div className="result-box">
                <span className="result-text">Election Notification(2025-26)</span>
                <button className="view-result-btn" onClick={handleViewResult}>
                  VIEW SCHEDULE
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{marginLeft: '6px'}}>
                    <path d="M12 4L4 12M12 4H6M12 4V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .election-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem;
          color: white;
          min-height: 80vh;
        }

        .main-title {
          font-size: 2.5rem;
          color: #ffd700;
          text-align: center;
          margin-bottom: 3rem;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .content-wrapper {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 2rem;
          align-items: start;
        }

        .main-content {
          width: 100%;
        }

        .info-section {
          background: rgba(255, 255, 255, 0.05);
          padding: 2rem;
          border-radius: 12px;
          backdrop-filter: blur(10px);
        }

        .info-text {
          font-size: 1rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 1.3rem;
        }

        .election-details {
          margin: 1.5rem 0;
          padding: 1.3rem;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 8px;
        }

        .detail-item {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 0.7rem;
          line-height: 1.5;
        }

        .detail-label {
          font-weight: 700;
          color: white;
        }

        .note-section {
          background: rgba(255, 215, 0, 0.1);
          padding: 0.9rem 1.2rem;
          border-radius: 8px;
          border-left: 4px solid #ffd700;
          font-size: 0.9rem;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.9);
        }

        .note-label {
          font-weight: 700;
          color: #ffd700;
        }

        .notices-sidebar {
          position: sticky;
          top: 100px;
        }

        .notices-section {
          background: rgba(255, 255, 255, 0.05);
          padding: 1.5rem;
          border-radius: 12px;
          backdrop-filter: blur(10px);
        }

        .notices-title {
          font-size: 1.5rem;
          color: #ffd700;
          margin-bottom: 1.2rem;
          font-weight: 700;
        }

        .result-box {
          border: 2px solid rgba(255, 255, 255, 0.3);
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1rem;
          transition: all 0.3s;
        }

        .result-box:last-child {
          margin-bottom: 0;
        }

        .result-box:hover {
          border-color: #ffd700;
          background: rgba(255, 215, 0, 0.05);
        }

        .result-text {
          font-size: 0.9rem;
          color: white;
          font-weight: 500;
          display: block;
          margin-bottom: 0.8rem;
          line-height: 1.4;
        }

        .view-result-btn {
          background: transparent;
          color: #ffd700;
          border: 2px solid #ffd700;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.8rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
          letter-spacing: 0.5px;
          width: 100%;
        }

        .view-result-btn:hover {
          background: #ffd700;
          color: #1e2933;
        }

        @media (max-width: 1024px) {
          .content-wrapper {
            grid-template-columns: 1fr;
          }

          .notices-sidebar {
            position: static;
          }
        }

        @media (max-width: 768px) {
          .election-container {
            padding: 1rem;
          }

          .main-title {
            font-size: 1.8rem;
          }

          .info-section, .notices-section {
            padding: 1.2rem;
          }

          .info-text {
            font-size: 0.95rem;
          }

          .election-details {
            padding: 1rem;
          }

          .detail-item {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </>
  );
}

export default Election;