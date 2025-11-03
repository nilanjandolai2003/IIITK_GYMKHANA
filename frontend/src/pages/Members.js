import React, { useState, useEffect, useContext } from 'react';
import MemberCard from '../components/MemberCard';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';

function Members() {
  const { isAuthenticated } = useContext(AuthContext);
  const [members, setMembers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    post: '',
    contact: '',
    photo: null
  });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await api.get('/members');
      setMembers(res.data);
    } catch (err) {
      console.error('Error fetching members:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      form.append('name', formData.name);
      form.append('post', formData.post);
      form.append('contact', formData.contact);
      
      if (formData.photo) {
        form.append('photo', formData.photo);
      }

      await api.post('/members', form, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setShowForm(false);
      setFormData({
        name: '',
        post: '',
        contact: '',
        photo: null
      });
      fetchMembers();
    } catch (err) {
      console.error('Error adding member:', err);
      alert('Failed to add member: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = (id) => {
    setMembers(members.filter(member => member._id !== id));
  };

  return (
    <>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Gymkhana Members, 2025-26 session</h2>
          {isAuthenticated && (
            <button className="btn" onClick={() => setShowForm(true)}>
              Add Member
            </button>
          )}
        </div>

        <div className="grid">
          {members.map(member => (
            <MemberCard key={member._id} member={member} onDelete={handleDelete} />
          ))}
        </div>

        {members.length === 0 && (
          <p style={{ textAlign: 'center', color: '#888', marginTop: '2rem' }}>
            No members added yet.
          </p>
        )}
      </div>

      {showForm && (
        <div className="modal active" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: '#667eea', marginBottom: '1.5rem' }}>Add New Member</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Post/Position</label>
                <input
                  type="text"
                  value={formData.post}
                  onChange={(e) => setFormData({ ...formData, post: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Contact Number</label>
                <input
                  type="tel"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Member Photo (optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData({ ...formData, photo: e.target.files[0] })}
                />
                <small style={{ color: '#888', display: 'block', marginTop: '0.3rem' }}>
                  Photo will be automatically resized to fit the card
                </small>
              </div>
              <button type="submit" className="btn">Add Member</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Members;