import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import './ClubCard.css';

function ClubCard({ club, onDelete }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [showFullscreen, setShowFullscreen] = useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this club?')) {
      try {
        await api.delete(`/clubs/${club._id}`);
        onDelete(club._id);
      } catch (err) {
        alert('Failed to delete club');
      }
    }
  };

  // Get photo URL
  const photoUrl = club.photo ? `${api.defaults.baseURL}/clubs/${club._id}/photo` : null;

  return (
    <>
    <div className="club-card">
      {/* Fixed size photo container */}
      <div className="club-photo-container"
      onClick={() => photoUrl && setShowFullscreen(true)}
          style={{ cursor: photoUrl ? 'pointer' : 'default' }}>
        {photoUrl ? (
          <img 
            src={photoUrl} 
            alt={club.name}
            className="club-photo"
          />
        ) : (
          <div className="club-photo-placeholder">
            <span>🎯</span>
            <p>No Photo</p>
          </div>
        )}
      </div>

      {/* Club details */}
      <div className="club-details-container">
        <h3 className="club-name">{club.name}</h3>
        <p className="club-description">{club.description}</p>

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
      alt={club.name}  
      className="fullscreen-image"
      onClick={(e) => e.stopPropagation()}
    />
    <div className="fullscreen-caption">{club.name}</div>  
  </div>
)}</>
  );
}

export default ClubCard;