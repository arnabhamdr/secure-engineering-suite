import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const nav = useNavigate();

  return (
    <div className="bg-slate-900 p-4 flex justify-between">
      <h1>Engineering Suite</h1>

      <div className="space-x-4">
        <button onClick={() => nav("/dashboard")}>Dashboard</button>
        <button onClick={() => nav("/projects")}>Projects</button>
        <button onClick={() => nav("/admin")}>Admin</button>
      </div>
    </div>
  );
}
