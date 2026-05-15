import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Modal from "../components/modals/Modal";
import TaskFilters from "../components/tasks/TaskFilters";
import TaskItem from "../components/tasks/TaskItem";
import EmptyState from "../components/common/EmptyState";
import Loader from "../components/common/Loader";
import ErrorState from "../components/common/ErrorState";
import { createTask, deleteTask, getProjectTasks, updateTask, updateTaskStatus } from "../services/taskService";
import { joinProjectRoom } from "../socket/socket";
import { useSocketEvents } from "../hooks/useSocketEvents";

const defaultTask = { title: "", description: "", priority: "medium", dueDate: "" };

function ProjectDetailsPage() {
  const { projectId } = useParams();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ status: "", priority: "", search: "" });
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [form, setForm] = useState(defaultTask);

  const loadTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getProjectTasks(projectId, filters);
      setTasks(response.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    joinProjectRoom(projectId);
    loadTasks();
  }, [projectId, filters.status, filters.priority, filters.search]);

  useSocketEvents(
    useMemo(
      () => ({
        task_created: (payload) => setTasks((prev) => [payload.task, ...prev]),
        task_updated: (payload) => setTasks((prev) => prev.map((t) => (t.id === payload.task.id ? payload.task : t))),
        task_deleted: (payload) => setTasks((prev) => prev.filter((t) => t.id !== payload.taskId)),
        status_changed: (payload) =>
          setTasks((prev) => prev.map((t) => (t.id === payload.task.id ? { ...t, status: payload.task.status } : t))),
      }),
      []
    )
  );

  const handleSubmit = async () => {
    debugger
    try {
      if (selectedTask) {
        await updateTask(selectedTask.id, form);
        toast.success("Task updated");
      } else {
        await createTask(projectId, form);
        toast.success("Task created");
      }
      setModalOpen(false);
      setSelectedTask(null);
      setForm(defaultTask);
      loadTasks();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await deleteTask(taskId);
      toast.success("Task deleted");
      loadTasks();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleStatus = async (taskId, status) => {
    try {
      await updateTaskStatus(taskId, status);
      toast.success("Task status updated");
      setTasks((prev) => prev.map((task) => (task.id === taskId ? { ...task, status } : task)));
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Project Tasks</h1>
        <Button onClick={() => setModalOpen(true)}>Create Task</Button>
      </div>

      <TaskFilters filters={filters} onChange={setFilters} />

      {loading ? <Loader text="Loading tasks..." /> : null}
      {error ? <ErrorState message={error} onRetry={loadTasks} /> : null}
      {!loading && !error && tasks.length === 0 ? <EmptyState title="No tasks found" /> : null}

      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onEdit={(item) => {
              setSelectedTask(item);
              setForm({
                title: item.title,
                description: item.description || "",
                priority: item.priority || "medium",
                dueDate: item.dueDate || "",
              });
              setModalOpen(true);
            }}
            onDelete={handleDelete}
            onStatusChange={handleStatus}
          />
        ))}
      </div>

      <Modal
        isOpen={modalOpen}
        title={selectedTask ? "Edit Task" : "Create Task"}
        onClose={() => {
          setModalOpen(false);
          setSelectedTask(null);
          setForm(defaultTask);
        }}
      >
        <div className="space-y-3">
          <Input label="Title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
          <Input
            label="Description"
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
          />
          <Input
            label="Due Date"
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm((p) => ({ ...p, dueDate: e.target.value }))}
          />
          <Button className="w-full" onClick={handleSubmit}>
            Save Task
          </Button>
        </div>
      </Modal>
    </section>
  );
}

export default ProjectDetailsPage;
