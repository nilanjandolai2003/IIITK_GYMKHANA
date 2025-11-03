import React, { useState, useEffect, useContext } from 'react';
import AwardCard from '../components/AwardCard';
import '../components/AwardCard.css'; 
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';

function Awards() {
  const { isAuthenticated } = useContext(AuthContext);
  const [awards, setAwards] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    eventName: '',
    winnerName: '',
    firstRunnerUp: '',
    secondRunnerUp: '',
    date: '',
    photo: null
  });

  useEffect(() => {
    fetchAwards();
  }, []);

  const fetchAwards = async () => {
    try {
      const res = await api.get('/awards');
      setAwards(res.data);
    } catch (err) {
      console.error('Error fetching awards:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      form.append('eventName', formData.eventName);
      form.append('winnerName', formData.winnerName);
      form.append('firstRunnerUp', formData.firstRunnerUp || '');
      form.append('secondRunnerUp', formData.secondRunnerUp || '');
      form.append('date', formData.date);
      
      if (formData.photo) {
        form.append('photo', formData.photo);
      }

      const response = await api.post('/awards', form, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      console.log('Success:', response.data);

      setShowForm(false);
      setFormData({
        eventName: '',
        winnerName: '',
        firstRunnerUp: '',
        secondRunnerUp: '',
        date: '',
        photo: null
      });
      fetchAwards();
    } catch (err) {
      console.error('Full error:', err);
      console.error('Error response:', err.response?.data);
      alert('Failed to add award: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = (id) => {
    setAwards(awards.filter(award => award._id !== id));
  };

  return (
    <>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Awards & Achievements</h2>
          {isAuthenticated && (
            <button className="btn" onClick={() => setShowForm(true)}>
              Add Award
            </button>
          )}
        </div>

        <div className="grid">
          {awards.map(award => (
            <AwardCard key={award._id} award={award} onDelete={handleDelete} />
          ))}
        </div>

        {awards.length === 0 && (
          <p style={{ textAlign: 'center', color: '#888', marginTop: '2rem' }}>
            No awards to display yet.
          </p>
        )}
      </div>

      {showForm && (
        <div className="modal active" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: '#667eea', marginBottom: '1.5rem' }}>Add New Award</h2>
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
                <label>Winner</label>
                <input
                  type="text"
                  value={formData.winnerName}
                  onChange={(e) => setFormData({ ...formData, winnerName: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>1st Runner Up</label>
                <input
                  type="text"
                  value={formData.firstRunnerUp}
                  onChange={(e) => setFormData({ ...formData, firstRunnerUp: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>2nd Runner Up</label>
                <input
                  type="text"
                  value={formData.secondRunnerUp}
                  onChange={(e) => setFormData({ ...formData, secondRunnerUp: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData({ ...formData, photo: e.target.files[0] })}
                />
                <small style={{ color: '#888', display: 'block', marginTop: '0.3rem' }}>
                  Photo will be automatically resized to fit the card
                </small>
              </div>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn">Add Award</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Awards;