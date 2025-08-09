import React, { useState } from 'react';

const AddEvent = () => {
  const [eventData, setEventData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    createdBy: '',
  });

  const handleChange = (e) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/events`, {
        method: 'POST',
        headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
        body: JSON.stringify(eventData),
      });
      const result = await res.json();
      alert("✅ Event added!");
      setEventData({ title: '', description: '', date: '', location: '', createdBy: '' });
    } catch (err) {
      alert("❌ Failed to add event");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Add New Event</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={eventData.title} onChange={handleChange} required /><br /><br />
        <textarea name="description" placeholder="Description" value={eventData.description} onChange={handleChange} required /><br /><br />
        <input type="date" name="date" value={eventData.date} onChange={handleChange} required /><br /><br />
        <input name="location" placeholder="Location" value={eventData.location} onChange={handleChange} required /><br /><br />
        <input name="createdBy" placeholder="Created By" value={eventData.createdBy} onChange={handleChange} /><br /><br />
        <button type="submit">Add Event</button>
      </form>
    </div>
  );
};

export default AddEvent;
