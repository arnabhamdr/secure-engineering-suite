import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [projects, setProjects] = useState<any[]>([]);

  const load = async () => {
    const res = await api.get("/projects");
    setProjects(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <Navbar />

      <div className="p-6 grid grid-cols-3 gap-4">
        {projects.map((p) => (
          <div key={p.id} className="bg-slate-800 p-4 rounded">
            <h2 className="text-xl">{p.name}</h2>
            <p>{p.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
