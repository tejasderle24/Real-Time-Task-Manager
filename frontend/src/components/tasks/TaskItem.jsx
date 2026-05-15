import { formatIndianDate } from "../../utils/formatIndianDate";
import Button from "../common/Button";

function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="rounded-lg border border-border bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="font-medium">{task.title}</h4>
          <p className="text-sm text-muted">{task.description || "No description"}</p>
          <p className="mt-2 text-xs text-slate-500">
            Priority: {task.priority || "medium"} | Due: {formatIndianDate(task.due_date || "N/A")}
          </p>
        </div>
        <select
          value={task.status || "todo"}
          className="rounded-md border border-border px-2 py-1 text-sm"
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option value="todo">Todo</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
      <div className="mt-3 flex gap-2">
        <Button variant="secondary" onClick={() => onEdit(task)}>
          Edit
        </Button>
        <Button variant="danger" onClick={() => onDelete(task.id)}>
          Delete
        </Button>
      </div>
    </div>
  );
}

export default TaskItem;
