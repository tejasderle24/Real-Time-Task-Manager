import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="rounded-xl bg-white p-10 text-center shadow-lg">
        <h1 className="text-4xl font-bold">404</h1>
        <p className="mt-2 text-muted">Page not found</p>
        <Link className="mt-4 inline-block text-brand-700" to="/">
          Go back home
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
