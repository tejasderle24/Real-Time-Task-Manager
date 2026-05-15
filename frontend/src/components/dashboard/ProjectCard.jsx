import Button from "../common/Button";

function ProjectCard({ project, onOpen, onEdit, onDelete }) {
  return (
    <div className="rounded-xl border border-border bg-white p-4 shadow-sm transition hover:shadow-md">
      <h3 className="font-semibold">{project.name}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-muted">{project.description || "No description"}</p>
      <div className="mt-4 flex gap-2">
        <Button onClick={() => onOpen(project)}>Open</Button>
        <Button variant="secondary" onClick={() => onEdit(project)}>
          Edit
        </Button>
        <Button variant="danger" onClick={() => onDelete(project.id)}>
          Delete
        </Button>
      </div>
    </div>
  );
}

export default ProjectCard;
