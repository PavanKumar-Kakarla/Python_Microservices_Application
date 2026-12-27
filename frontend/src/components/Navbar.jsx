import { Link } from "react-router-dom";
import {
    FaShoppingCart,
    FaUser,
    FaSearch
} from "react-icons/fa";

function Navbar() {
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

                <div
                    className="collapse navbar-collapse"
                    id="navbarContent"
                >
                    <div className="search-box mx-auto">
                        <input
                            type="text"
                            placeholder="Search products..."
                        />
                        <button type="button">
                            <FaSearch />
                        </button>
                    </div>

                    <div className="navbar-actions">
                        <Link to="/login">
                            <FaUser /> Login
                        </Link>

                        <Link to="/cart">
                            <FaShoppingCart /> Cart
                        </Link>
                    </div>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;