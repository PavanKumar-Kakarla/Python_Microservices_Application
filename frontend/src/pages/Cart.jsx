
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import apiClient from "../services/apiClient";

import {
    getCart,
    updateCartItem,
    removeCartItem,
    clearCart
} from "../services/cartService";

function Cart() {
    const [cart, setCart] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    // Fetch cart and product details
    useEffect(() => {
        fetchCartData();
    }, []);

    const fetchCartData = async () => {
        try {
            setLoading(true);
            setError("");

            const [cartResponse, productsResponse] =
                await Promise.all([
                    getCart(),
                    apiClient.get("/gateway/products")
                ]);

            setCart(cartResponse);
            setProducts(productsResponse.data);

        } catch (err) {
            console.error("Failed to load cart:", err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.detail ||
                "Unable to load your shopping cart."
            );

        } finally {
            setLoading(false);
        }
    };

    // Get product details using product ID
    const getProduct = (productId) => {
        return products.find(
            (product) => product.id === productId
        );
    };

    // Increase or decrease product quantity
    const handleQuantityChange = async (item, newQuantity) => {
        if (newQuantity < 1) return;

        try {
            setUpdatingId(item.id);
            setError("");

            await updateCartItem(
                item.product_id,
                newQuantity
            );

            const updatedCart = await getCart();
            setCart(updatedCart);

        } catch (err) {
            console.error("Quantity update failed:", err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.detail ||
                "Unable to update quantity."
            );

        } finally {
            setUpdatingId(null);
        }
    };

    // Remove individual product
    const handleRemoveItem = async (item) => {
        try {
            setUpdatingId(item.id);
            setError("");

            await removeCartItem(item.product_id);

            const updatedCart = await getCart();
            setCart(updatedCart);

        } catch (err) {
            console.error("Remove item failed:", err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.detail ||
                "Unable to remove product."
            );

        } finally {
            setUpdatingId(null);
        }
    };

    // Clear all products from cart
    const handleClearCart = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to remove all products from your cart?"
        );

        if (!confirmed) return;

        try {
            setUpdatingId("clear");
            setError("");

            await clearCart();

            const updatedCart = await getCart();
            setCart(updatedCart);

        } catch (err) {
            console.error("Clear cart failed:", err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.detail ||
                "Unable to clear your cart."
            );

        } finally {
            setUpdatingId(null);
        }
    };

    // Calculate cart subtotal
    const subtotal = (cart?.items || []).reduce(
        (total, item) => {
            return total +
                Number(item.unit_price) * item.quantity;
        },
        0
    );

    // Loading screen
    if (loading) {
        return (
            <div className="container text-center mt-5">
                <div
                    className="spinner-border text-primary"
                    role="status"
                >
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>

                <p className="mt-2">
                    Loading your cart...
                </p>
            </div>
        );
    }

    const cartItems = cart?.items || [];

    return (
        <div className="container py-5">

            <h2 className="mb-4">
                Shopping Cart
            </h2>

            {/* Error Message */}
            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* Empty Cart */}
            {cartItems.length === 0 ? (

                <div className="text-center py-5">

                    <h4>Your cart is empty</h4>

                    <p className="text-muted">
                        Explore products and add them to your cart.
                    </p>

                    <Link
                        to="/"
                        className="btn btn-primary mt-3"
                    >
                        Continue Shopping
                    </Link>

                </div>

            ) : (

                <div className="row">

                    {/* Cart Products */}
                    <div className="col-lg-8">

                        {cartItems.map((item) => {

                            const product = getProduct(
                                item.product_id
                            );

                            const isUpdating =
                                updatingId === item.id ||
                                updatingId === "clear";

                            return (

                                <div
                                    key={item.id}
                                    className="card mb-3 shadow-sm"
                                >

                                    <div className="card-body">

                                        <div className="row align-items-center">

                                            {/* Product Details */}
                                            <div className="col-md-6">

                                                <h5>
                                                    {product?.name ||
                                                        `Product #${item.product_id}`}
                                                </h5>

                                                <p className="text-muted mb-1">
                                                    {product?.brand || ""}
                                                </p>

                                                <p className="mb-1">
                                                    Unit Price: ₹
                                                    {Number(
                                                        item.unit_price
                                                    ).toFixed(2)}
                                                </p>

                                                <p className="fw-semibold mb-0">
                                                    Item Total: ₹
                                                    {(
                                                        Number(item.unit_price) *
                                                        item.quantity
                                                    ).toFixed(2)}
                                                </p>

                                            </div>

                                            {/* Quantity and Remove */}
                                            <div className="col-md-6 mt-3 mt-md-0">

                                                <div className="d-flex align-items-center justify-content-md-end gap-2">

                                                    {/* Decrease */}
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-secondary"
                                                        disabled={
                                                            isUpdating ||
                                                            item.quantity <= 1 ||
                                                            updatingId !== null
                                                        }
                                                        onClick={() =>
                                                            handleQuantityChange(
                                                                item,
                                                                item.quantity - 1
                                                            )
                                                        }
                                                    >
                                                        −
                                                    </button>

                                                    <span className="fw-bold">
                                                        {item.quantity}
                                                    </span>

                                                    {/* Increase */}
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-secondary"
                                                        disabled={
                                                            updatingId !== null
                                                        }
                                                        onClick={() =>
                                                            handleQuantityChange(
                                                                item,
                                                                item.quantity + 1
                                                            )
                                                        }
                                                    >
                                                        +
                                                    </button>

                                                    {/* Remove */}
                                                    <button
                                                        type="button"
                                                        className="btn btn-danger ms-2"
                                                        disabled={
                                                            updatingId !== null
                                                        }
                                                        onClick={() =>
                                                            handleRemoveItem(item)
                                                        }
                                                    >
                                                        Remove
                                                    </button>

                                                </div>

                                                {isUpdating && (
                                                    <small className="text-muted d-block text-md-end mt-2">
                                                        Updating...
                                                    </small>
                                                )}

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            );

                        })}

                    </div>

                    {/* Order Summary */}
                    <div className="col-lg-4">

                        <div className="card shadow-sm">

                            <div className="card-body">

                                <h4 className="mb-4">
                                    Order Summary
                                </h4>

                                {/* Subtotal */}
                                <div className="d-flex justify-content-between mb-3">

                                    <span>
                                        Subtotal
                                    </span>

                                    <strong>
                                        ₹{subtotal.toFixed(2)}
                                    </strong>

                                </div>

                                {/* Clear Cart */}
                                <button
                                    type="button"
                                    className="btn btn-outline-danger w-100 mb-3"
                                    disabled={updatingId !== null}
                                    onClick={handleClearCart}
                                >
                                    {updatingId === "clear"
                                        ? "Clearing..."
                                        : "Clear Cart"}
                                </button>

                                {/* Shipping */}
                                <div className="d-flex justify-content-between mb-3">

                                    <span>
                                        Shipping
                                    </span>

                                    <span>
                                        Calculated at checkout
                                    </span>

                                </div>

                                <hr />

                                {/* Total */}
                                <div className="d-flex justify-content-between mb-4">

                                    <h5>
                                        Total
                                    </h5>

                                    <h5>
                                        ₹{subtotal.toFixed(2)}
                                    </h5>

                                </div>

                                {/* Checkout */}
                                <Link
                                    to="/checkout"
                                    className="btn btn-primary w-100"
                                >
                                    Proceed to Checkout
                                </Link>

                                {/* Continue Shopping */}
                                <Link
                                    to="/"
                                    className="btn btn-outline-secondary w-100 mt-2"
                                >
                                    Continue Shopping
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Cart;
