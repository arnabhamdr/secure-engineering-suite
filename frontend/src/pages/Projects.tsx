import { useEffect, useState } from "react";
import api from "../api/axios";
import CreateProject from "../components/CreateProject";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  const load = async () => {
    const res = await api.get("/projects");
    setProjects(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6">
      <CreateProject onCreated={load} />

      <div className="grid grid-cols-3 gap-4 mt-4">
        {projects.map((p: any) => (
          <div key={p.id} className="bg-slate-800 p-4 rounded">
            <h2>{p.name}</h2>
            <p>{p.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
