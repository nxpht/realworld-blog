import { Link, NavLink } from "react-router";
import Container from "./Container";
import { useCurrentUser } from "../hooks/useCurrentUser";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import { useLogout } from "../hooks/useLogout";

function Navbar() {
  const { user, loading } = useCurrentUser();
  const handleLogout = useLogout();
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
              <li>
                <button type="button" className="cursor-pointer" onClick={handleLogout}>
                  Log Out
                </button>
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
