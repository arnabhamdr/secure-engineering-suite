import React from "react";

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    type: string;
    description: string;
    creator?: {
      fullName: string;
    };
    createdAt?: string;
  };
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="bg-slate-800 rounded-xl p-5 shadow-lg border border-slate-700">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-semibold text-white">{project.name}</h2>

          <span className="inline-block mt-2 px-2 py-1 text-sm rounded bg-blue-600 text-white">
            {project.type}
          </span>
        </div>
      </div>

      <p className="text-slate-300 mt-4">{project.description}</p>

      <div className="mt-4 text-sm text-slate-400">
        <p>
          <strong>Creator:</strong> {project.creator?.fullName || "Unknown"}
        </p>

        {project.createdAt && (
          <p>
            <strong>Created:</strong>{" "}
            {new Date(project.createdAt).toLocaleDateString()}
          </p>
        )}
      </div>

      <div className="flex gap-2 mt-5">
        {onEdit && (
          <button
            onClick={() => onEdit(project.id)}
            className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 rounded text-white"
          >
            Edit
          </button>
        )}

        {onDelete && (
          <button
            onClick={() => onDelete(project.id)}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-white"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
