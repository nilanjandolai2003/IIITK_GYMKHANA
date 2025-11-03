import React, { useState, useEffect, useContext } from 'react';
import ClubCard from '../components/ClubCard';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';

function Clubs() {
  const { isAuthenticated } = useContext(AuthContext);
  const [clubs, setClubs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    photo: null
  });

  useEffect(() => {
    fetchClubs();
  }, []);

  const fetchClubs = async () => {
    try {
      const res = await api.get('/clubs');
      setClubs(res.data);
    } catch (err) {
      console.error('Error fetching clubs:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      form.append('name', formData.name);
      form.append('description', formData.description);
      
      if (formData.photo) {
        form.append('photo', formData.photo);
      }

      await api.post('/clubs', form, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setShowForm(false);
      setFormData({
        name: '',
        description: '',
        photo: null
      });
      fetchClubs();
    } catch (err) {
      console.error('Error adding club:', err);
      alert('Failed to add club: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = (id) => {
    setClubs(clubs.filter(club => club._id !== id));
  };

  return (
    <>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Student Clubs</h2>
          {isAuthenticated && (
            <button className="btn" onClick={() => setShowForm(true)}>
              Add Club
            </button>
          )}
        </div>

        <div className="grid">
          {clubs.map(club => (
            <ClubCard key={club._id} club={club} onDelete={handleDelete} />
          ))}
        </div>

        {clubs.length === 0 && (
          <p style={{ textAlign: 'center', color: '#888', marginTop: '2rem' }}>
            No clubs available yet.
          </p>
        )}
      </div>

      {showForm && (
        <div className="modal active" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: '#667eea', marginBottom: '1.5rem' }}>Add New Club</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Club Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Club Photo (optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData({ ...formData, photo: e.target.files[0] })}
                />
                <small style={{ color: '#888', display: 'block', marginTop: '0.3rem' }}>
                  Photo will be automatically resized to fit the card
                </small>
              </div>
              <button type="submit" className="btn">Add Club</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Clubs;