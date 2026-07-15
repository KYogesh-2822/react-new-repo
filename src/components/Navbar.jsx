import { NavLink } from 'react-router'
function Navbar() {
    return (
        <nav>
            <NavLink to="/">
                Home
            </NavLink>
            <NavLink to="/about">
                About
            </NavLink>
            <NavLink to="/contact-us">
                Contact
            </NavLink>
           
        </nav>
        // <nav className="navbar">
        //     <a href="#home">Home</a>
        //     <a href="#about">About</a>
        //     <a href="#contact-us">Contact</a>
        // </nav>
    );
}
export default Navbar