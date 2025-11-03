import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import './GalleryItem.css';

function GalleryItem({ photo, onDelete }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [showFullscreen, setShowFullscreen] = useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this photo?')) {
      try {
        await api.delete(`/gallery/${photo._id}`);
        onDelete(photo._id);
      } catch (err) {
        alert('Failed to delete photo');
      }
    }
  };

  // Get photo URL
  const photoUrl = photo.photo ? `${api.defaults.baseURL}/gallery/${photo._id}/photo` : null;

  return (
    <>
    <div className="gallery-item">
      {/* Fixed size photo container */}
      <div className="gallery-photo-container"
      onClick={() => photoUrl && setShowFullscreen(true)}
          style={{ cursor: photoUrl ? 'pointer' : 'default' }}>
        {photoUrl ? (
          <img 
            src={photoUrl} 
            alt={photo.eventName}
            className="gallery-photo"
          />
        ) : (
          <div className="gallery-photo-placeholder">
            <span>📷</span>
            <p>No Photo</p>
          </div>
        )}
      </div>

      {/* Event details */}
      <div className="gallery-details-container">
        <h3 className="event-name">{photo.eventName}</h3>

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
            alt={photo.eventName}
            className="fullscreen-image"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="fullscreen-caption">{photo.eventName}</div>
        </div>
      )}
     
    </>
  );
}

export default GalleryItem;