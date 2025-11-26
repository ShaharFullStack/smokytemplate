import { NavLink } from "react-router-dom";
import "./Menu.css";

export function Menu(): JSX.Element {

    return (
        <div className="Menu">
            {/* Home Menu */}
            <div className="main-menu">
                <div className="dropdown">
                    <NavLink to="/home" className={({ isActive }) => (isActive ? "active-link" : "")}>
                        Home
                    </NavLink>
                </div>
                <div className="dropdown">
                    <NavLink to="/about" className={({ isActive }) => (isActive ? "active-link" : "")}>
                        About
                    </NavLink>
                </div>
                <div className="dropdown">
                    <NavLink to="/contact-us" className={({ isActive }) => (isActive ? "active-link" : "")}>
                        Contact Us
                    </NavLink>
                </div>
            </div>
        </div>
    );
}
