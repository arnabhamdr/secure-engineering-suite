import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Admin() {
  const [users, setUsers] = useState([]);

  const load = async () => {
    const res = await api.get("/admin/users");
    setUsers(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Admin Panel</h1>

      {users.map((u: any) => (
        <div key={u.id} className="bg-slate-800 p-4 mb-2 rounded">
          {u.fullName} - {u.role}
        </div>
      ))}
    </div>
  );
}
