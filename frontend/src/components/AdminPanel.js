import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function AdminPanel({ onClose }) {
  const { logout, changePassword } = useContext(AuthContext);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogout = () => {
    logout();
    onClose();
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      setMessage('Passwords do not match!');
      return;
    }

    const result = await changePassword(currentPassword, newPassword);
    
    if (result.success) {
      setMessage('Password changed successfully!');
      setTimeout(() => {
        setShowPasswordForm(false);
        setMessage('');
      }, 2000);
    } else {
      setMessage(result.error);
    }
  };

  return (
    <>
      <div className="modal active" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2 className="modal-title">Admin Panel</h2>
            <button className="close-btn" onClick={onClose}>&times;</button>
          </div>

          {!showPasswordForm ? (
            <div className="admin-actions">
              <p style={{ marginBottom: '1rem', color: '#666' }}>
                Logged in as Administrator
              </p>
              <button 
                className="btn" 
                onClick={() => setShowPasswordForm(true)}
              >
                Change Password
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={handleLogout}
                style={{ background: '#6c757d', marginTop: '1rem' }}
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              {message && (
                <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
                  {message}
                </div>
              )}
              
              <form onSubmit={handlePasswordChange}>
                <div className="form-group">
                  <label>Current Password</label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn">Change Password</button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => setShowPasswordForm(false)}
                  style={{ background: '#6c757d', marginTop: '1rem' }}
                >
                  Cancel
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        .admin-actions {
          padding: 1rem 0;
        }

        .message {
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1rem;
        }

        .message.success {
          background: #d4edda;
          color: #155724;
        }

        .message.error {
          background: #fee;
          color: #c33;
        }
      `}</style>
    </>
  );
}

export default AdminPanel;