import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="home-container">



      {/* HERO SECTION */}
      <section className="hero-area">
        <p className="tag">Dashboard Portal</p>
        <h1 className="title">
          Smart User <span>Management</span> System
        </h1>
        <p className="subtitle">
          Handle your database quickly, track user activity, edit anytime, export data,
          and keep everything organized with a neat interface.
        </p>
        <button className="action-main" onClick={() => nav("/manage")}>
          Enter Dashboard
        </button>
      </section>

      {/* CARD SECTION */}
      <section className="card-section">

        <div className="card" onClick={() => nav("/add")}>
          <div className="icon">➕</div>
          <h3>Add User</h3>
          <p>Register new users instantly</p>
        </div>

        {/* <div className="card">
          <div className="icon">📁</div>
          <h3>Database Overview</h3>
          <p>Full insight & stats (soon)</p>
        </div> */}

        <div className="card" onClick={() => nav("/manage")}>
          <div className="icon">🛠</div>
          <h3>Manage Records</h3>
          <p>Edit / update / delete users</p>
        </div>

      </section>
    </div>
  );
}
