import { Link } from "react-router-dom";

function Language() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Select Language</h1>

      <Link to="/dashboard">
        <button>English</button>
      </Link>

      <br /><br />

      <Link to="/dashboard">
        <button>हिन्दी</button>
      </Link>
    </div>
  );
}

export default Language;