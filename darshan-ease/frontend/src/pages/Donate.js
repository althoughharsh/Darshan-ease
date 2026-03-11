import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const Donate = () => {
  const { templeId } = useParams();
  const navigate = useNavigate();

  const [temple, setTemple] = useState(null);
  const [form, setForm] = useState({ amount: '', message: '' });
  const [loadingTemple, setLoadingTemple] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchTemple = async () => {
      try {
        const { data } = await axios.get(`/temples/${templeId}`);
        setTemple(data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load temple');
      } finally {
        setLoadingTemple(false);
      }
    };

    fetchTemple();
  }, [templeId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await axios.post('/donations', {
        templeId,
        amount: Number(form.amount),
        message: form.message,
      });
      toast.success('Donation submitted successfully');
      navigate(`/temples/${templeId}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit donation');
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingTemple) {
    return <div className="container text-center py-5">Loading donation page...</div>;
  }

  return (
    <div className="container" style={{ maxWidth: 600 }}>
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h3 className="mb-3">Donate</h3>
          <p className="text-muted">Temple: {temple?.name || 'Temple'}</p>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Amount (₹)</label>
              <input
                type="number"
                className="form-control"
                min="1"
                value={form.amount}
                onChange={(event) => setForm((prev) => ({ ...prev, amount: event.target.value }))}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea
                className="form-control"
                rows="4"
                value={form.message}
                onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                placeholder="Optional message"
              />
            </div>
            <button type="submit" className="btn btn-success w-100" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Donate Now'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Donate;
