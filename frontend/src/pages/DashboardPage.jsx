import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import ProjectCard from "../components/dashboard/ProjectCard";
import Modal from "../components/modals/Modal";
import { createProject, deleteProject, getProjects, updateProject } from "../services/projectService";
import { useDebounce } from "../hooks/useDebounce";

function DashboardPage() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    status: "pending",
    deadline: "",
  });

  const loadProjects = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getProjects(debouncedSearch);
      setProjects(response.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, [debouncedSearch]);

  const handleSave = async () => {
    try {
      if (!form.name.trim()) {
        toast.error("Project name is required");
        return;
      }

      const payload = {
        name: form.name.trim(),
        description: form.description || null,
        status: form.status,
        deadline: form.deadline || null,
      };

      if (editingProject) {
        await updateProject(editingProject.id, payload);
        toast.success("Project updated");
      } else {
        await createProject(payload);
        toast.success("Project created");
      }
      setModalOpen(false);
      setEditingProject(null);
      setForm({ name: "", description: "", status: "pending", deadline: "" });
      loadProjects();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProject(id);
      toast.success("Project deleted");
      loadProjects();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 rounded-xl bg-white p-4 md:flex-row md:items-center md:justify-between">
        <Input label="Search projects" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Button
          onClick={() => {
            setEditingProject(null);
            setForm({ name: "", description: "", status: "pending", deadline: "" });
            setModalOpen(true);
          }}
        >
          Create Project
        </Button>
      </div>

      {loading ? <Loader text="Loading projects..." /> : null}
      {error ? <ErrorState message={error} onRetry={loadProjects} /> : null}
      {!loading && !error && projects.length === 0 ? <EmptyState title="No projects yet" /> : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpen={() => navigate(`/projects/${project.id}`)}
            onEdit={(item) => {
              setEditingProject(item);
              setForm({
                name: item.name || "",
                description: item.description || "",
                status: item.status || "pending",
                deadline: item.deadline ? String(item.deadline).slice(0, 10) : "",
              });
              setModalOpen(true);
            }}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <Modal
        isOpen={modalOpen}
        title={editingProject ? "Edit Project" : "Create Project"}
        onClose={() => {
          setModalOpen(false);
          setEditingProject(null);
          setForm({ name: "", description: "", status: "pending", deadline: "" });
        }}
      >
        <div className="space-y-3">
          <Input
            label="Project Name"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          />
          <Input
            label="Description"
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
          />
          <div>
            <label className="text-sm font-medium text-slate-700">Status</label>
            <select
              className="mt-1 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
              value={form.status}
              onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <Input
            label="Deadline"
            type="date"
            value={form.deadline}
            onChange={(e) => setForm((prev) => ({ ...prev, deadline: e.target.value }))}
          />
          <Button className="w-full" onClick={handleSave}>
            Save
          </Button>
        </div>
      </Modal>
    </section>
  );
}

export default DashboardPage;
