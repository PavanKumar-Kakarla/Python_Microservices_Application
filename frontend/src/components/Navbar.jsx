
import { Link, useNavigate } from "react-router-dom";

import {
    FaShoppingCart,
    FaUser,
    FaSearch,
    FaSignOutAlt
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

function Navbar() {
    const {
        user,
        loading,
        isAuthenticated,
        logout
    } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const email = user?.email || user?.user?.email;

    return (
        <nav className="navbar navbar-expand-lg shopsphere-navbar">
            <div className="container">

                {/* Brand */}
                <Link
                    className="navbar-brand shopsphere-logo"
                    to="/"
                >
                    ShopSphere
                </Link>

                {/* Mobile Toggle */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarContent"
                >

                    {/* Search */}
                    <div className="search-box mx-auto">
                        <input
                            type="text"
                            placeholder="Search products..."
                        />

                        <button type="button">
                            <FaSearch />
                        </button>
                    </div>

                    {/* Navbar Actions */}
                    <div className="navbar-actions d-flex align-items-center gap-3">

                        {/* Authentication */}
                        {loading ? (

                            <span className="navbar-account-placeholder">
                                <FaUser /> Loading...
                            </span>

                        ) : isAuthenticated ? (

                            <>
                                {/* User Email */}
                                <span
                                    className="navbar-user-email"
                                    title={email || "Logged-in account"}
                                >
                                    <FaUser />
                                    <span>
                                        {email || "My Account"}
                                    </span>
                                </span>

                                {/* Logout */}
                                <button
                                    type="button"
                                    className="navbar-logout-btn"
                                    onClick={handleLogout}
                                >
                                    <FaSignOutAlt />
                                    <span>Logout</span>
                                </button>
                            </>

                        ) : (

                            <>
                                <Link to="/login">
                                    <FaUser />
                                    <span>Login</span>
                                </Link>

                                <Link to="/register">
                                    Register
                                </Link>
                            </>

                        )}

                        {/* Cart */}
                        <Link
                            to="/cart"
                            className="navbar-cart-link"
                        >
                            <FaShoppingCart />
                            <span>Cart</span>
                        </Link>

                    </div>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
