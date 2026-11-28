import { Link, isRouteErrorResponse, useRouteError } from "react-router";

function ErrorPage() {
  const error = useRouteError();

  let title = "404";
  let message = "Page not found";

  if (isRouteErrorResponse(error)) {
    title = String(error.status);
    message = error.statusText || message;
  } else if (error instanceof Error) {
    title = "Oops!";
    message = error.message;
  }

  return (
    <div className="mt-5 flex flex-col items-center justify-center gap-2">
      <h1 className="text-6xl text-brand">{title}</h1>
      <p className="default-text">{message}</p>
      <Link to="/articles" className="px-4 py-2 rounded-lg border border-brand text-sm text-brand">
        Back to home
      </Link>
    </div>
  );
}

export default ErrorPage;
