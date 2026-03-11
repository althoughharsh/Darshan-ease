import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Temples = () => {
  const [temples, setTemples] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTemples = async () => {
      try {
        const { data } = await axios.get('/temples');
        setTemples(data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to fetch temples');
      } finally {
        setLoading(false);
      }
    };

    fetchTemples();
  }, []);

  if (loading) {
    return <div className="container text-center py-5">Loading temples...</div>;
  }

  return (
    <div className="container">
      <h2 className="mb-4">Temples</h2>
      <div className="row g-4">
        {temples.map((temple) => (
          <div key={temple._id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <img src={temple.imageUrl} className="card-img-top" alt={temple.name} style={{ height: 220, objectFit: 'cover' }} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{temple.name}</h5>
                <p className="card-text text-muted">{temple.location}</p>
                <p className="card-text">{temple.description.slice(0, 100)}...</p>
                <Link to={`/temples/${temple._id}`} className="btn btn-outline-primary mt-auto">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Temples;
