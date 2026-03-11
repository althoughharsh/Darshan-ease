import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [temples, setTemples] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [templesRes, bookingsRes, donationsRes] = await Promise.all([
          axios.get('/temples'),
          axios.get('/bookings'),
          axios.get('/donations'),
        ]);

        setTemples(templesRes.data);
        setBookings(bookingsRes.data);
        setDonations(donationsRes.data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to fetch admin data');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  if (loading) {
    return <div className="container text-center py-5">Loading admin dashboard...</div>;
  }

  return (
    <div className="container">
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card text-bg-primary shadow-sm">
            <div className="card-body">
              <h5>Total Temples</h5>
              <h3>{temples.length}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-bg-success shadow-sm">
            <div className="card-body">
              <h5>Total Bookings</h5>
              <h3>{bookings.length}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-bg-warning shadow-sm">
            <div className="card-body">
              <h5>Total Donations</h5>
              <h3>{donations.length}</h3>
            </div>
          </div>
        </div>
      </div>

      <h4 className="mb-3">All Bookings</h4>
      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-light">
            <tr>
              <th>User</th>
              <th>Temple</th>
              <th>Date</th>
              <th>Tickets</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>{booking.user?.name || '-'}</td>
                <td>{booking.temple?.name || '-'}</td>
                <td>{booking.slot?.date ? new Date(booking.slot.date).toLocaleDateString() : '-'}</td>
                <td>{booking.numberOfTickets}</td>
                <td>₹{booking.totalAmount}</td>
                <td>
                  <span className={`badge ${booking.status === 'CONFIRMED' ? 'bg-success' : 'bg-secondary'}`}>
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
