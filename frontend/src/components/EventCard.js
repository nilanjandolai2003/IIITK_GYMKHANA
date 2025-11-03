import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import './EventCard.css';

function EventCard({ event, onDelete }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [showFullscreen, setShowFullscreen] = useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await api.delete(`/events/${event._id}`);
        onDelete(event._id);
      } catch (err) {
        alert('Failed to delete event');
      }
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Get photo URL
  const photoUrl = event.photo ? `${api.defaults.baseURL}/events/${event._id}/photo` : null;

  return (
    <>
    <div className="event-card">
      {/* Fixed size photo container */}
      <div className="event-photo-container"
      onClick={() => photoUrl && setShowFullscreen(true)}
          style={{ cursor: photoUrl ? 'pointer' : 'default' }}>
        {photoUrl ? (
          <img 
            src={photoUrl} 
            alt={event.name}
            className="event-photo"
          />
        ) : (
          <div className="event-photo-placeholder">
            <span>📅</span>
            <p>No Photo</p>
          </div>
        )}
      </div>

      {/* Event details */}
      <div className="event-details-container">
        <h3 className="event-name">{event.name}</h3>
        <p className="event-description">{event.description}</p>
        
        <div className="event-info">
          <div className="info-item">
            <span className="info-icon">📅</span>
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="info-item">
            <span className="info-icon">🕐</span>
            <span>{event.time}</span>
          </div>
          <div className="info-item">
            <span className="info-icon">📍</span>
            <span>{event.venue}</span>
          </div>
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
      alt={event.name}  
      className="fullscreen-image"
      onClick={(e) => e.stopPropagation()}
    />
    <div className="fullscreen-caption">{event.name}</div>  
  </div>
)}</>
  );
}

export default EventCard;