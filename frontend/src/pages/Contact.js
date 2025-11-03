import React from 'react';

function Contact() {
  return (
    <>
      <div className="card">
        <h2>Contact Us</h2>
        
        <div className="contact-content">
          <div className="contact-section">
            <h3>Get in Touch</h3>
            <p>
              Have questions or suggestions? We'd love to hear from you! 
              Reach out to us through any of the following channels:
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <h4>Email</h4>
              <a href="mailto:gymkhana@iiitk.ac.in" className="contact-link">
                gymkhana@iiitk.ac.in
              </a>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <h4>Phone</h4>
              <p className="contact-text">+91 1234567890</p>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <h4>Address</h4>
              <p className="contact-text">
                IIIT Kalyani<br />
                West Bengal, India
              </p>
            </div>

            <div className="contact-item">
              <div className="contact-icon">🌐</div>
              <h4>Social Media</h4>
              <div className="social-links">
                <a href="#" className="social-link">Facebook</a>
                <a href="#" className="social-link">Instagram</a>
                <a href="#" className="social-link">Twitter</a>
              </div>
            </div>
          </div>

          <div className="office-hours">
            <h3>Office Hours</h3>
            <p>Monday - Friday: 10:00 AM - 5:00 PM</p>
            <p>Saturday & Sunday: Closed</p>
            
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-content {
          margin-top: 2rem;
        }

        .contact-section {
          margin-bottom: 2rem;
        }

        .contact-section h3 {
          color: #667eea;
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .contact-section p {
          color: #666;
          line-height: 1.8;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin: 2rem 0;
        }

        .contact-item {
          background: #f8f9fa;
          padding: 2rem;
          border-radius: 12px;
          text-align: center;
          transition: transform 0.3s;
        }

        .contact-item:hover {
          transform: translateY(-5px);
        }

        .contact-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .contact-item h4 {
          color: #333;
          font-size: 1.2rem;
          margin-bottom: 0.8rem;
        }

        .contact-link {
          color: #667eea;
          text-decoration: none;
          font-weight: 600;
        }

        .contact-link:hover {
          text-decoration: underline;
        }

        .contact-text {
          color: #666;
          line-height: 1.6;
        }

        .social-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          align-items: center;
        }

        .social-link {
          color: #667eea;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.2s;
        }

        .social-link:hover {
          color: #764ba2;
        }

        .office-hours {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 2rem;
          border-radius: 12px;
          margin-top: 2rem;
        }

        .office-hours h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .office-hours p {
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }

        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}

export default Contact;