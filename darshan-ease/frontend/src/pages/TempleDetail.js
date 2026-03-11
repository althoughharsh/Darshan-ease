import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const TempleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [temple, setTemple] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTempleData = async () => {
      try {
        const [templeResponse, slotsResponse] = await Promise.all([
          axios.get(`/temples/${id}`),
          axios.get(`/slots/temple/${id}`),
        ]);

        setTemple(templeResponse.data);
        setSlots(slotsResponse.data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to fetch temple details');
      } finally {
        setLoading(false);
      }
    };

    fetchTempleData();
  }, [id]);

  const handleBook = (slot) => {
    if (!isAuthenticated) {
      toast.info('Please login to book a slot');
      navigate('/login');
      return;
    }

    navigate(`/book/${slot._id}`, { state: { slot } });
  };

  if (loading) {
    return <div className="container text-center py-5">Loading temple details...</div>;
  }

  if (!temple) {
    return <div className="container text-center py-5">Temple not found.</div>;
  }

  return (
    <div className="container">
      <div className="card shadow-sm mb-4">
        <img src={temple.imageUrl} alt={temple.name} className="card-img-top" style={{ maxHeight: 350, objectFit: 'cover' }} />
        <div className="card-body">
          <h2>{temple.name}</h2>
          <p className="text-muted">{temple.location}</p>
          <p>{temple.description}</p>
          {isAuthenticated && (
            <Link to={`/donate/${temple._id}`} className="btn btn-success">
              Donate to Temple
            </Link>
          )}
        </div>
      </div>

      <h4 className="mb-3">Available Darshan Slots</h4>
      {slots.length === 0 ? (
        <div className="alert alert-info">No slots available for this temple yet.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Price</th>
                <th>Available Seats</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {slots.map((slot) => (
                <tr key={slot._id}>
                  <td>{new Date(slot.date).toLocaleDateString()}</td>
                  <td>{slot.time}</td>
                  <td>₹{slot.price}</td>
                  <td>{slot.availableSeats}</td>
                  <td>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleBook(slot)}
                      disabled={slot.availableSeats < 1}
                    >
                      Book Now
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TempleDetail;
