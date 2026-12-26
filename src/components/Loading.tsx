import RefreshIcon from "@mui/icons-material/Refresh";

function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-1 py-10 text-brand" role="status">
      <RefreshIcon className="animate-spin" sx={{ fontSize: 56 }} />
      <p className="text-3xl">loading</p>
    </div>
  );
}

export default Loading;
