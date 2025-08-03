import { useParams, Link } from 'react-router-dom';
import doctors from '../data/doctors.json';

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctors.find(d => d.id === parseInt(id));

  if (!doctor) return <p>Doctor not found</p>;

  return (
    <div className="container">
      <div className="card">
        <img src={doctor.image} alt={doctor.name} />
        <h2>{doctor.name}</h2>
        <p>{doctor.specialization}</p>
        <p style={{ color: doctor.status === "Available Today" ? "green" : doctor.status === "Fully Booked" ? "red" : "orange" }}>
          {doctor.status}
        </p>

        <h3>Available Times:</h3>
        <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
          {doctor.availability.length
            ? doctor.availability.map(time => <li key={time}>{time}</li>)
            : <li>Not available</li>
          }
        </ul>

        <Link to={`/book/${doctor.id}`} className="button">Book Appointment</Link>
      </div>
    </div>
  );
};

export default DoctorProfile;
