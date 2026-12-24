import { Link, NavLink, useLocation } from "react-router";
import Container from "./Container";
import { useCurrentUser } from "../hooks/useCurrentUser";
import EditIcon from "@mui/icons-material/Edit";
import SettingsIcon from "@mui/icons-material/Settings";

function Navbar() {
  const { user, loading } = useCurrentUser();
  const location = useLocation();
  const from = location.state?.from ?? location;
  return (
    <nav className="py-2 border-b border-black/10">
      <Container className="flex justify-between items-center">
        <Link to="/articles" className="font-bold text-2xl text-brand">
          RealWorld Blog
        </Link>
        <ul className="flex gap-3 items-center">
          <li>
            <NavLink to="/articles">Home</NavLink>
          </li>
          {loading ? null : user ? (
            <>
              <li>
                <NavLink to="/new-article" className="flex items-center gap-1">
                  <EditIcon fontSize="small" className="text-brand" /> New Post
                </NavLink>
              </li>
              <li>
                <NavLink to="/settings" className="flex items-center gap-1">
                  <SettingsIcon fontSize="small" className="text-brand" /> Settings
                </NavLink>
              </li>
              <li>
                <NavLink to="/profile" className="flex items-center gap-2">
                  <img
                    src={user.image || "/avatar.png"}
                    className="w-7 h-7 rounded-full object-cover"
                    alt=""
                  />

                  {user.username}
                </NavLink>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to="/sign-in" state={{ from }}>
                  Sign In
                </NavLink>
              </li>
              <li>
                <NavLink to="/sign-up" state={{ from }}>
                  Sign Up
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </Container>
    </nav>
  );
}
export default Navbar;
