import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="nav-inner">
        <NavLink className="nav-link" to="/" end>Home</NavLink>
        <NavLink className="nav-link" to="/students">Students</NavLink>
        <NavLink className="nav-link" to="/courses">Courses</NavLink>
        <NavLink className="nav-link" to="/contact">Contact</NavLink>
      </div>
    </nav>
  );
}
export default Navbar;
