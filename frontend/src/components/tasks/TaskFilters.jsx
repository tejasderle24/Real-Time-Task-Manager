import Input from "../common/Input";

function TaskFilters({ filters, onChange }) {
  return (
    <div className="grid gap-3 rounded-xl bg-white p-4 md:grid-cols-3">
      <Input
        label="Search"
        placeholder="Search by title"
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
      />
      <div>
        <label className="text-sm font-medium">Status</label>
        <select
          className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm"
          value={filters.status}
          onChange={(e) => onChange({ ...filters, status: e.target.value })}
        >
          <option value="">All</option>
          <option value="todo">Todo</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
      <div>
        <label className="text-sm font-medium">Priority</label>
        <select
          className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm"
          value={filters.priority}
          onChange={(e) => onChange({ ...filters, priority: e.target.value })}
        >
          <option value="">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
    </div>
  );
}

export default TaskFilters;
