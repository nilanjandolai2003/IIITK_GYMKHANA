import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import './MemberCard.css';

function MemberCard({ member, onDelete }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [showFullscreen, setShowFullscreen] = useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await api.delete(`/members/${member._id}`);
        onDelete(member._id);
      } catch (err) {
        alert('Failed to delete member');
      }
    }
  };

  // Get photo URL
  const photoUrl = member.photo ? `${api.defaults.baseURL}/members/${member._id}/photo` : null;

  return (
    <>
    <div className="member-card">
      {/* Fixed size photo container */}
      <div className="member-photo-container"
      onClick={() => photoUrl && setShowFullscreen(true)}
          style={{ cursor: photoUrl ? 'pointer' : 'default' }}>
        {photoUrl ? (
          <img 
            src={photoUrl} 
            alt={member.name}
            className="member-photo"
          />
        ) : (
          <div className="member-photo-placeholder">
            <span>👤</span>
            <p>No Photo</p>
          </div>
        )}
      </div>

      {/* Member details */}
      <div className="member-details-container">
        <h3 className="member-name">{member.name}</h3>
        <p className="member-post">{member.post}</p>
        
        <div className="member-contact">
          <span className="contact-icon">📞</span>
          <span>{member.contact}</span>
        </div>

        {isAuthenticated && (
          <button className="delete-btn" onClick={handleDelete}>
            Delete
          </button>
        )}
      </div>
    </div>
    {showFullscreen && photoUrl && (
  <div className="fullscreen-modal" onClick={() => setShowFullscreen(false)}>
    <button className="close-fullscreen" onClick={() => setShowFullscreen(false)}>
      ✕
    </button>
    <img 
      src={photoUrl} 
      alt={member.name}  
      className="fullscreen-image"
      onClick={(e) => e.stopPropagation()}
    />
    <div className="fullscreen-caption">{member.name}</div>  
  </div>
)}</>
  );
}

export default MemberCard;