import { Outlet , Link } from "react-router-dom";

function Header() {
  return (
    <>
      <div className="header">
      <div className="navbar">
        <div className="logo">
         <a href=""><img src="img/logo.png" alt="Logo" /></a>
        </div>
        <nav>
          <ul className="sidemenu" id="sidemenu">
            <li className="nlink">
              <Link to="/" style={{textDecoration:"none", color:"white"}}>Home</Link>
            </li>
            <li className="nlink">
              <Link to="/gallery"  style={{textDecoration:"none", color:"white"}}>Gallery</Link>
            </li>
            <li className="nlink">
              <Link to="/teacher"  style={{textDecoration:"none", color:"white"}}>Teachers</Link>
            </li>
            <li className="nlink">
              <Link to="/about"  style={{textDecoration:"none", color:"white"}}>About</Link>
            </li>
            <li className="nlink">
              <Link to="/contact"  style={{textDecoration:"none", color:"white"}}>Contact Us</Link>
            </li>
            <li className="nlink">
              <Link to="/blog"  style={{textDecoration:"none", color:"white"}}>Blogs</Link>
            </li>
             <li className="nlink">
              <Link to="/admin"  style={{textDecoration:"none", color:"white"}}>Admin</Link>
            </li>
          </ul>
        </nav>
      </div>
      </div>
    </>
  );
}

export default Header;
