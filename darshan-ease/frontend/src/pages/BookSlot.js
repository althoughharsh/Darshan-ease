import { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const BookSlot = () => {
  const { slotId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [slot, setSlot] = useState(location.state?.slot || null);
  const [tickets, setTickets] = useState(1);
  const [loading, setLoading] = useState(!location.state?.slot);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchSlot = async () => {
      if (slot) {
        return;
      }

      try {
        const { data } = await axios.get(`/slots/${slotId}`);
        setSlot(data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to fetch slot details');
      } finally {
        setLoading(false);
      }
    };

    fetchSlot();
  }, [slot, slotId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await axios.post('/bookings', {
        slotId,
        numberOfTickets: Number(tickets),
      });
      toast.success('Booking confirmed successfully');
      navigate('/my-bookings');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book slot');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="container text-center py-5">Loading slot details...</div>;
  }

  if (!slot) {
    return <div className="container text-center py-5">Slot not found.</div>;
  }

  return (
    <div className="container" style={{ maxWidth: 600 }}>
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h3 className="mb-3">Book Darshan Slot</h3>
          <p className="mb-1">
            <strong>Temple:</strong> {slot.temple?.name || 'Temple'}
          </p>
          <p className="mb-1">
            <strong>Date:</strong> {new Date(slot.date).toLocaleDateString()}
          </p>
          <p className="mb-1">
            <strong>Time:</strong> {slot.time}
          </p>
          <p className="mb-3">
            <strong>Price per ticket:</strong> ₹{slot.price}
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Number of Tickets</label>
              <input
                type="number"
                className="form-control"
                min="1"
                max={slot.availableSeats}
                value={tickets}
                onChange={(event) => setTickets(event.target.value)}
                required
              />
              <small className="text-muted">Available seats: {slot.availableSeats}</small>
            </div>
            <div className="mb-3">
              <strong>Total:</strong> ₹{Number(tickets || 0) * slot.price}
            </div>
            <button type="submit" className="btn btn-primary w-100" disabled={submitting || slot.availableSeats < 1}>
              {submitting ? 'Booking...' : 'Confirm Booking'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookSlot;
