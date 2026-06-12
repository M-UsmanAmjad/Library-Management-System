import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");
    const name = localStorage.getItem("name");
    const token = localStorage.getItem("token");

    const logout = () => {

        localStorage.clear();
        navigate("/login");

        window.location.reload();

    };

    return (
        <nav className="navbar">

            <div className="logo">
                LibraryMS
            </div>

            <div className="nav-links">

                <Link
                    to="/"
                    className="nav-link"
                >
                    Home
                </Link>

                {!token && (
                    <>
                        <Link
                            to="/login"
                            className="nav-link"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="nav-link"
                        >
                            Register
                        </Link>
                    </>
                )}

                {token && (
                    <>
                        <Link
                            to="/dashboard"
                            className="nav-link"
                        >
                            Dashboard
                        </Link>

                        <Link
                            to="/books"
                            className="nav-link"
                        >
                            Books
                        </Link>

                        <Link
                            to="/chatbot"
                            className="nav-link"
                        >
                            Chatbot
                        </Link>

                        {role === "admin" && (
                            <>
                                <Link
                                    to="/manage-books"
                                    className="nav-link"
                                >
                                    Manage Books
                                </Link>

                                <Link
                                    to="/analysis"
                                    className="nav-link"
                                >
                                    Analytics
                                </Link>
                            </>
                        )}

                        {role === "student" && (
                            <Link
                                to="/my-borrowings"
                                className="nav-link"
                            >
                                My Borrowings
                            </Link>
                        )}

                        <div className="user-info">

                            <span className="welcome">
                                {name}
                            </span>

                            <span className="role-badge">
                                {role}
                            </span>

                            <button
                                onClick={logout}
                                className="logout-btn"
                            >
                                Logout
                            </button>

                        </div>
                    </>
                )}

            </div>

        </nav>
    );
}

export default Navbar;