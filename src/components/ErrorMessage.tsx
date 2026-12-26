import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";

type ErrorMessageProps = {
  message?: string;
};

function ErrorMessage({
  message = "Something went wrong. Please try again later.",
}: ErrorMessageProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-2 py-10 text-red-500"
      role="alert"
    >
      <ErrorOutlineIcon sx={{ fontSize: 48 }} />
      <p className="text-lg text-center">{message}</p>
    </div>
  );
}

export default ErrorMessage;
