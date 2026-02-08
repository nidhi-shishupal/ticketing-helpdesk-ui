import { Link, useLocation } from "react-router-dom";

function Sidebar() {
    const location = useLocation();

    const isActive = (path) =>
        location.pathname === path ? "active-link" : "";

    return (
        <div className="sidebar">
            <h2 className="logo">Helpdesk</h2>

            <nav className="nav">
                <Link to="/dashboard" className={isActive("/dashboard")}>
                    Dashboard
                </Link>
                <Link to="/tickets" className={isActive("/tickets")}>
                    Tickets
                </Link>
            </nav>
        </div>
    );
}

export default Sidebar;
