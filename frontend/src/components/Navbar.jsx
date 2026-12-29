
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser, FaSearch, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, loading, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg shopsphere-navbar">
            <div className="container">
                <Link className="navbar-brand shopsphere-logo" to="/">
                    ShopSphere
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarContent">
                    <div className="search-box mx-auto">
                        <input type="text" placeholder="Search products..." />
                        <button type="button">
                            <FaSearch />
                        </button>
                    </div>

                    <div className="navbar-actions">
                        {!loading && (
                            <>
                                {isAuthenticated ? (
                                    <>
                                        <span className="me-3 text-white">
                                            <FaUser /> {user?.email}
                                        </span>

                                        <button
                                            type="button"
                                            className="btn btn-link text-white text-decoration-none"
                                            onClick={handleLogout}
                                        >
                                            <FaSignOutAlt /> Logout
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login">
                                            <FaUser /> Login
                                        </Link>

                                        <Link to="/register">
                                            Register
                                        </Link>
                                    </>
                                )}

                                <Link to="/cart">
                                    <FaShoppingCart /> Cart
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
