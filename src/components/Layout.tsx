import { Outlet } from "react-router";
import Navbar from "./Navbar";
function Layout() {
  return (
    <div className="min-h-dvh flex flex-col">
      <header>
        <Navbar />
      </header>
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
