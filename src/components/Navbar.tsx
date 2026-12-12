import { Link, NavLink } from "react-router";
import Container from "./Container";
import { useCurrentUser } from "../hooks/useCurrentUser";
import PersonIcon from "@mui/icons-material/Person";
import EditIcon from "@mui/icons-material/Edit";
import SettingsIcon from "@mui/icons-material/Settings";

function Navbar() {
  const { user, loading } = useCurrentUser();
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
                  <PersonIcon fontSize="small" className="text-brand" />
                  {user.username}
                </NavLink>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to="/sign-in">Sign In</NavLink>
              </li>
              <li>
                <NavLink to="/sign-up">Sign Up</NavLink>
              </li>
            </>
          )}
        </ul>
      </Container>
    </nav>
  );
}
export default Navbar;
