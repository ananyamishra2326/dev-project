import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Smart Bharat Dashboard</h1>

      <br />

      <Link to="/document"><button>📄 Documents</button></Link>

      <br /><br />

      <Link to="/complaint"><button>🚨 Complaint & Emergency</button></Link>

      <br /><br />

      <Link to="/schemes"><button>💡 Government Schemes</button></Link>

      <br /><br />

      <Link to="/assistant"><button>🤖 AI Assistant</button></Link>

      <br /><br />

      <Link to="/news"><button>📰 Civic Updates</button></Link>
    </div>
  );
}

export default Dashboard;