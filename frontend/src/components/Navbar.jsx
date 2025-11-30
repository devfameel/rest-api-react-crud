import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  return (
    <nav style={{
      background: "#5e1313ff",
       padding: "1.5rem",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      position: "fixed",
      top: 2,
      width:"96%",
      zIndex: 1000,
      boxShadow: "2px 2px 10px 10px rgba(0,0,0,0.1)",
    
      
    }}>
      <h2 style={{ margin: 0 }}>USER MANAGER</h2>
      <div style={{ display: "flex", gap: "1rem" , paddingLeft :"20px",  marginRight :"70px" }}>
        <Link to="/" style={{ color: location.pathname === "/" ? "#05010fff" : "white", textDecoration: "none", fontSize: "1.1rem", fontWeight: "600" }}>Home</Link>
        <Link to="/add" style={{ color: location.pathname === "/add" ? "#05010fff" : "white", textDecoration: "none", fontSize: "1.1rem", fontWeight: "600" }}>Add User</Link>
        <Link to="/manage" style={{ color: location.pathname === "/manage" ? "#05010fff" : "white", textDecoration: "none", fontSize: "1.1rem", fontWeight: "600" }}>Manage Users</Link>
      </div>
    </nav>
  );
}