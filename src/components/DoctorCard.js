import { Link } from 'react-router-dom';

const DoctorCard = ({ doctor }) => (
  <div className="bg-white p-4 rounded shadow-md">
    <img src={doctor.image} alt={doctor.name} className="w-32 h-32 object-cover rounded-full mb-2" />
    <h2 className="text-lg font-bold">{doctor.name}</h2>
    <p className="text-sm">{doctor.specialization}</p>
    <p className="text-sm text-green-600">{doctor.status}</p>
    <Link to={`/doctor/${doctor.id}`} className="text-blue-500 mt-2 inline-block">View Profile</Link>
  </div>
);

export default DoctorCard;
