import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div>
      <h2>Page Not Found</h2>
      <p>Requested page not found</p>
      <p>
        Would like to Navigate to Home Page <Link to="/">Home Page</Link>?
      </p>
    </div>
  );
}

export default NotFound;
