import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container">
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm">
        <div className="container-fluid py-5 text-center">
          <h1 className="display-5 fw-bold">Welcome to DarshanEase</h1>
          <p className="col-md-8 fs-5 mx-auto">
            Book temple darshan tickets easily, manage your bookings, and support temples through donations.
          </p>
          <Link to="/temples" className="btn btn-primary btn-lg">
            Explore Temples
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
