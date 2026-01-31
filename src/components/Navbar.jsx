import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link className="nav-link" to="/">Home</Link>
      <Link className="nav-link" to="/tasks">All Tasks</Link>
      <Link className="nav-link" to="/completed">Completed</Link>
      <Link className="nav-link" to="/pending">Pending</Link>
    </nav>
  );
}

export default Navbar;
