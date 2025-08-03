import React, { useState } from 'react';
import doctors from '../data/doctors.json';
import { Link } from 'react-router-dom';

const Home = () => {
  const [search, setSearch] = useState('');

  const filtered = doctors.filter(doc =>
    doc.name.toLowerCase().includes(search.toLowerCase()) ||
    doc.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Available Doctors</h1>
      <input
        type="text"
        placeholder="Search by name or specialization..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="grid">
        {filtered.map(doctor => (
          <div className="card" key={doctor.id}>
            <img src={doctor.image} alt={doctor.name} />
            <h2>{doctor.name}</h2>
            <p>{doctor.specialization}</p>
            <p>{doctor.status}</p>
            <Link to={`/doctor/${doctor.id}`} className="button">View Profile</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
