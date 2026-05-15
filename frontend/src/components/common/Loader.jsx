function Loader({ text = "Loading..." }) {
  return <div className="animate-pulse rounded-lg bg-white p-4 text-sm text-muted">{text}</div>;
}

export default Loader;
