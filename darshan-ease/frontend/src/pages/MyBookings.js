import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState('');

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get('/bookings/my');
      setBookings(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    setCancellingId(bookingId);
    try {
      await axios.put(`/bookings/cancel/${bookingId}`);
      toast.success('Booking cancelled successfully');
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setCancellingId('');
    }
  };

  if (loading) {
    return <div className="container text-center py-5">Loading bookings...</div>;
  }

  return (
    <div className="container">
      <h2 className="mb-4">My Bookings</h2>
      {bookings.length === 0 ? (
        <div className="alert alert-info">You have no bookings yet.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Temple</th>
                <th>Date</th>
                <th>Time</th>
                <th>Tickets</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.temple?.name}</td>
                  <td>{booking.slot?.date ? new Date(booking.slot.date).toLocaleDateString() : '-'}</td>
                  <td>{booking.slot?.time || '-'}</td>
                  <td>{booking.numberOfTickets}</td>
                  <td>₹{booking.totalAmount}</td>
                  <td>
                    <span className={`badge ${booking.status === 'CONFIRMED' ? 'bg-success' : 'bg-secondary'}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleCancel(booking._id)}
                      disabled={booking.status === 'CANCELLED' || cancellingId === booking._id}
                    >
                      {cancellingId === booking._id ? 'Cancelling...' : 'Cancel'}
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

export default MyBookings;
