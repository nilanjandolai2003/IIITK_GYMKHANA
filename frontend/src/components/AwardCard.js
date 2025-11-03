import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';

function AwardCard({ award, onDelete }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [showFullscreen, setShowFullscreen] = useState(false);
  
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this award?')) {
      try {
        await api.delete(`/awards/${award._id}`);
        onDelete(award._id);
      } catch (err) {
        console.error('Error deleting award:', err);
        alert('Failed to delete award');
      }
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Get photo URL
  const photoUrl = award.photo ? `${api.defaults.baseURL}/awards/${award._id}/photo` : null;

  return (
    <>
    <div className="award-card">
      {/* Fixed size photo container */}
      <div className="award-photo-container"
      onClick={() => photoUrl && setShowFullscreen(true)}
          style={{ cursor: photoUrl ? 'pointer' : 'default' }}>
        {photoUrl ? (
          <img 
            src={photoUrl} 
            alt={award.eventName}
            className="award-photo"
          />
        ) : (
          <div className="award-photo-placeholder">
            <span>🏆</span>
            
          </div>
        )}
      </div>

      {/* Award details */}
      <div className="award-details">
        <h3 className="award-event-name">{award.eventName}</h3>
        <div className="award-date">{formatDate(award.date)}</div>
        
        <div className="award-winners">
          <div className="winner-item winner-first">
            <span className="winner-label">🥇 Winner</span>
            <span className="winner-name">{award.winnerName}</span>
          </div>
          
          {award.firstRunnerUp && (
            <div className="winner-item winner-second">
              <span className="winner-label">🥈 1st Runner Up</span>
              <span className="winner-name">{award.firstRunnerUp}</span>
            </div>
          )}
          
          {award.secondRunnerUp && (
            <div className="winner-item winner-third">
              <span className="winner-label">🥉 2nd Runner Up</span>
              <span className="winner-name">{award.secondRunnerUp}</span>
            </div>
          )}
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
      alt={award.eventName}  
      className="fullscreen-image"
      onClick={(e) => e.stopPropagation()}
    />
    <div className="fullscreen-caption">{award.eventName}</div> 
  </div>
)}</>
  );
}

export default AwardCard;