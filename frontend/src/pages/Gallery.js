import React, { useState, useEffect, useContext } from 'react';
import GalleryItem from '../components/GalleryItem';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';

function Gallery() {
  const { isAuthenticated } = useContext(AuthContext);
  const [photos, setPhotos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    eventName: '',
    photo: null
  });

  useEffect(() => {
    fetchPhotos();
  }, []);

  const fetchPhotos = async () => {
    try {
      const res = await api.get('/gallery');
      setPhotos(res.data);
    } catch (err) {
      console.error('Error fetching photos:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      form.append('eventName', formData.eventName);
      
      if (formData.photo) {
        form.append('photo', formData.photo);
      }

      await api.post('/gallery', form, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setShowForm(false);
      setFormData({
        eventName: '',
        photo: null
      });
      fetchPhotos();
    } catch (err) {
      console.error('Error adding photo:', err);
      alert('Failed to add photo: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = (id) => {
    setPhotos(photos.filter(photo => photo._id !== id));
  };

  return (
    <>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Event Gallery</h2>
          {isAuthenticated && (
            <button className="btn" onClick={() => setShowForm(true)}>
              Add Photo
            </button>
          )}
        </div>

        <div className="grid">
          {photos.map(photo => (
            <GalleryItem key={photo._id} photo={photo} onDelete={handleDelete} />
          ))}
        </div>

        {photos.length === 0 && (
          <p style={{ textAlign: 'center', color: '#888', marginTop: '2rem' }}>
            No photos in the gallery yet.
          </p>
        )}
      </div>

      {showForm && (
        <div className="modal active" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: '#667eea', marginBottom: '1.5rem' }}>Add Photo</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Event Name</label>
                <input
                  type="text"
                  value={formData.eventName}
                  onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Event Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData({ ...formData, photo: e.target.files[0] })}
                  required
                />
                <small style={{ color: '#888', display: 'block', marginTop: '0.3rem' }}>
                  Photo will be automatically resized to fit the gallery
                </small>
              </div>
              <button type="submit" className="btn">Add Photo</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Gallery;