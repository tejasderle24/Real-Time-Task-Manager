function Button({ children, className = "", variant = "primary", ...props }) {
  const variants = {
    primary: "bg-brand-500 text-white hover:bg-brand-700",
    secondary: "bg-white text-slate-900 border border-border hover:bg-slate-50",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
