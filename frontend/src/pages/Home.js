import React from 'react';

function Home() {
  return (
    <>
      <div className="home-hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          
          <h1 className="hero-title">IIIT Kalyani Gymkhana</h1>
          <div className="hero-subtitle">Fostering Excellence, Building Community</div>
          <p className="hero-tagline">Welcomes You!</p>
        </div>
      </div>
      
      <div className="container">
        <div className="card">
          <h2>About Us</h2>
          <p className="about-text">
            The IIITK Gymkhana is the heart of student activities and extracurricular 
            engagement at our institute. We organize various cultural, technical, and 
            sports events throughout the year, providing a platform for students to 
            showcase their talents and develop their skills beyond academics.
          </p>
          <p className="about-text">
            Our mission is to create a vibrant campus life where every student can 
            explore their interests, develop leadership skills, and build lasting 
            memories with their peers.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎭</div>
            <h3>Cultural Events</h3>
            <p>Experience diverse cultural activities, festivals, and performances throughout the year.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💻</div>
            <h3>Technical Fests</h3>
            <p>Participate in hackathons, coding competitions, and technical workshops.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚽</div>
            <h3>Sports Activities</h3>
            <p>Engage in various sports tournaments and fitness programs.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Competitions</h3>
            <p>Showcase your talents in inter-college and intra-college competitions.</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .home-hero-section {
          position: relative;
          height: 600px;
          background: url('/photo.avif') center/cover;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: -2rem -2rem 2rem -2rem;
          overflow: hidden;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.85) 0%, rgba(118, 75, 162, 0.85) 100%);
        }

        .hero-content {
          position: relative;
          z-index: 1;
          text-align: center;
          color: white;
          padding: 2rem;
          max-width: 900px;
        }

        .logo-container {
          margin-bottom: 2rem;
        }

        .hero-logo {
          width: 120px;
          height: 120px;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border: 3px solid white;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: white;
          font-size: 3rem;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .hero-title {
          font-size: 3.5rem;
          margin-bottom: 1rem;
          font-weight: 800;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
          letter-spacing: 1px;
        }

        .hero-subtitle {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          opacity: 0.95;
          font-weight: 300;
          padding-bottom: 1.5rem;
          border-bottom: 2px solid rgba(255, 255, 255, 0.3);
          display: inline-block;
        }

        .hero-tagline {
          font-size: 2rem;
          font-weight: 600;
          margin-top: 1.5rem;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .about-text {
          line-height: 1.8;
          color: #666;
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .feature-card {
          background: white;
          padding: 2rem;
          border-radius: 15px;
          text-align: center;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 8px 30px rgba(102, 126, 234, 0.3);
        }

        .feature-icon {
          font-size: 3.5rem;
          margin-bottom: 1rem;
        }

        .feature-card h3 {
          color: #667eea;
          font-size: 1.4rem;
          margin-bottom: 1rem;
          font-weight: 700;
        }

        .feature-card p {
          color: #666;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .home-hero-section {
            height: 500px;
            margin: -2rem -1rem 2rem -1rem;
          }

          .hero-logo {
            width: 80px;
            height: 80px;
            font-size: 2rem;
          }

          .hero-title {
            font-size: 2.2rem;
          }

          .hero-subtitle {
            font-size: 1.3rem;
          }

          .hero-tagline {
            font-size: 1.5rem;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}

export default Home;