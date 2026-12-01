import { Link, NavLink } from "react-router";
import Container from "./Container";
function Navbar() {
  return (
    <nav className="py-2 border-b border-black/10">
      <Container className="flex justify-between items-center">
        <Link to="/articles" className="font-bold text-2xl text-brand">
          RealWorld Blog
        </Link>
        <ul className="flex gap-3">
          <li>
            <NavLink to="/articles">Home</NavLink>
          </li>
          <li>
            <NavLink to="/sign-in">Sign In</NavLink>
          </li>
          <li>
            <NavLink to="/sign-up">Sign Up</NavLink>
          </li>
        </ul>
      </Container>
    </nav>
  );
}
export default Navbar;
