import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to Home Page</h1>

      <p>Navigate to Dashboard:</p>
      <Link to="/dashboard">Go to Dashboard</Link>
    </div>
  );
}

export default Home;
