function Input({ label, error, ...props }) {
  return (
    <div className="space-y-1">
      {label && <label className="text-sm font-medium text-slate-700">{label}</label>}
      <input
        className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm outline-none ring-brand-500 focus:ring-2"
        {...props}
      />
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

export default Input;
