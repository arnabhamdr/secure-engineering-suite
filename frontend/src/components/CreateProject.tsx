import { useState } from "react";
import api from "../api/axios";

export default function CreateProject({ onCreated }: any) {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");

  const create = async () => {
    await api.post("/projects", {
      name,
      type,
      description,
    });

    onCreated();
  };

  return (
    <div className="bg-slate-800 p-4 rounded">
      <input
        className="p-2 text-black w-full mb-2"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="p-2 text-black w-full mb-2"
        placeholder="Type"
        onChange={(e) => setType(e.target.value)}
      />
      <input
        className="p-2 text-black w-full mb-2"
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="bg-green-600 w-full p-2" onClick={create}>
        Create
      </button>
    </div>
  );
}
