import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Smart Bharat</h1>
      <p>Your AI-Powered Civic Companion</p>

      <Link to="/language">
        <button>Get Started</button>
      </Link>
    </div>
  );
}

export default Home;