import { useParams } from 'react-router-dom';
import { useState } from 'react';
import doctors from '../data/doctors.json';

const BookAppointment = () => {
  const { id } = useParams();
  const doctor = doctors.find(d => d.id === parseInt(id));
  const [form, setForm] = useState({ name: '', email: '', datetime: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.datetime) return;
    setSubmitted(true);
  };

  if (!doctor) return <p>Doctor not found</p>;

  return (
    <div className="container">
      <div className="card">
        <h2>Book Appointment with {doctor.name}</h2>

        {submitted ? (
          <p style={{ color: "green", fontWeight: "bold" }}>
            ✅ Appointment booked successfully!
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <label>Patient Name</label>
            <input
              type="text"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
            />

            <label>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />

            <label>Date & Time</label>
            <input
              type="datetime-local"
              value={form.datetime}
              onChange={e => setForm({ ...form, datetime: e.target.value })}
              required
            />

            <button type="submit" className="button">Book</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookAppointment;
