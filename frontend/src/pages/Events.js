import React, { useState, useEffect, useContext } from 'react';
import EventCard from '../components/EventCard';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';

const EVENT_TYPES = ['All', 'Cultural', 'Music', 'Dance', 'Drama', 'Coding', 'Art', 'Sport', 'Special', 'Others'];

function Events() {
  const { isAuthenticated } = useContext(AuthContext);
  const [events, setEvents] = useState([]);
  const [selectedType, setSelectedType] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    date: '',
    time: '',
    venue: '',
    type: 'Others',
    photo: null
  });

  useEffect(() => {
    fetchEvents();
  }, [selectedType]);

  const fetchEvents = async () => {
    try {
      const url = selectedType === 'All' ? '/events' : `/events?type=${selectedType}`;
      const res = await api.get(url);
      setEvents(res.data);
    } catch (err) {
      console.error('Error fetching events:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      form.append('name', formData.name);
      form.append('description', formData.description);
      form.append('date', formData.date);
      form.append('time', formData.time);
      form.append('venue', formData.venue);
      form.append('type', formData.type);
      
      if (formData.photo) {
        form.append('photo', formData.photo);
      }

      await api.post('/events', form, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setShowForm(false);
      setFormData({
        name: '',
        description: '',
        date: '',
        time: '',
        venue: '',
        type: 'Others',
        photo: null
      });
      fetchEvents();
    } catch (err) {
      console.error('Error adding event:', err);
      alert('Failed to add event: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = (id) => {
    setEvents(events.filter(event => event._id !== id));
  };

  return (
    <>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Upcoming Events</h2>
          {isAuthenticated && (
            <button className="btn" onClick={() => setShowForm(true)}>
              Add Event
            </button>
          )}
        </div>

        {/* Event Type Filter Dropdown */}
        <div style={{ marginBottom: '2rem' }}>
          <label style={{ 
            fontSize: '1rem', 
            fontWeight: '600', 
            color: '#667eea',
            marginRight: '1rem'
          }}>
            Filter by Type:
          </label>
          <select 
            value={selectedType} 
            onChange={(e) => setSelectedType(e.target.value)}
            style={{
              padding: '0.6rem 1rem',
              fontSize: '1rem',
              borderRadius: '8px',
              border: '2px solid #667eea',
              background: 'white',
              color: '#333',
              cursor: 'pointer',
              minWidth: '180px',
              fontWeight: '500',
              transition: 'all 0.3s'
            }}
          >
            {EVENT_TYPES.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <span style={{ 
            marginLeft: '1rem', 
            color: '#888', 
            fontSize: '0.95rem' 
          }}>
            ({events.length} {events.length === 1 ? 'event' : 'events'})
          </span>
        </div>

        <div className="grid">
          {events.map(event => (
            <EventCard key={event._id} event={event} onDelete={handleDelete} />
          ))}
        </div>

        {events.length === 0 && (
          <p style={{ textAlign: 'center', color: '#888', marginTop: '2rem' }}>
            No {selectedType !== 'All' ? selectedType.toLowerCase() : ''} events scheduled at the moment.
          </p>
        )}
      </div>

      {showForm && (
        <div className="modal active" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: '#667eea', marginBottom: '1.5rem' }}>Add New Event</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Event Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Event Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    fontSize: '1rem',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    background: 'white'
                  }}
                >
                  {EVENT_TYPES.filter(t => t !== 'All').map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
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
                <label>Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Venue</label>
                <input
                  type="text"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Photo (optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData({ ...formData, photo: e.target.files[0] })}
                />
                <small style={{ color: '#888', display: 'block', marginTop: '0.3rem' }}>
                  Photo will be automatically resized to fit the card
                </small>
              </div>
              <button type="submit" className="btn">Add Event</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Events;