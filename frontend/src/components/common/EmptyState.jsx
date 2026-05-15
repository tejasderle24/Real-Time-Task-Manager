function EmptyState({ title = "No data found", description = "Try creating a new item." }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-white p-8 text-center">
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{description}</p>
    </div>
  );
}

export default EmptyState;
