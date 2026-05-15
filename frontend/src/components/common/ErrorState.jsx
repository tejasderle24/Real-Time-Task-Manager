import Button from "./Button";

function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-5">
      <p className="text-sm text-red-700">{message || "Something went wrong."}</p>
      {onRetry ? (
        <Button className="mt-3" variant="danger" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  );
}

export default ErrorState;
