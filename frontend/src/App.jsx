
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import "./App.css";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route
                        path="/cart"
                        element={
                            <div className="container mt-5">
                                <h2>Shopping Cart</h2>
                                <p>Welcome to your shopping cart.</p>
                            </div>
                        }
                    />

                    <Route
                        path="/checkout"
                        element={
                            <div className="container mt-5">
                                <h2>Checkout</h2>
                                <p>Checkout page coming soon.</p>
                            </div>
                        }
                    />

                    <Route
                        path="/orders"
                        element={
                            <div className="container mt-5">
                                <h2>My Orders</h2>
                                <p>Your orders will appear here.</p>
                            </div>
                        }
                    />
                </Route>
            </Routes>
        </>
    );
}

export default App;
