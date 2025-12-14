import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const nav = useNavigate();
  return (
    <div style={{ padding: 40 }}>
      <h2>Dashboard</h2>
      <button onClick={() => nav("/sweets")}>View Sweets</button>
      <button onClick={() => { localStorage.clear(); nav("/login"); }}>
        Logout
      </button>
    </div>
  );
}
