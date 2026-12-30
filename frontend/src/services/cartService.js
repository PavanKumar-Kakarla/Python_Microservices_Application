import apiClient from "./apiClient";

// Get JWT authorization header
const getAuthHeaders = () => {
    const accessToken = localStorage.getItem("access_token");

    return {
        Authorization: `Bearer ${accessToken}`
    };
};

// Get logged-in user's cart
export const getCart = async () => {
    const response = await apiClient.get("/gateway/cart", {
        headers: getAuthHeaders()
    });

    return response.data;
};

// Add product to cart
export const addCartItem = async (productId, quantity = 1) => {
    const response = await apiClient.post(
        "/gateway/cart/items",
        {
            product_id: productId,
            quantity: quantity
        },
        {
            headers: getAuthHeaders()
        }
    );

    return response.data;
};


// Update product quantity
export const updateCartItem = async (productId, quantity) => {
    const response = await apiClient.put(
        `/gateway/cart/items/${productId}`,
        {
            quantity: quantity
        },
        {
            headers: getAuthHeaders()
        }
    );

    return response.data;
};

// Remove product from cart
export const removeCartItem = async (productId) => {
    const response = await apiClient.delete(
        `/gateway/cart/items/${productId}`,
        {
            headers: getAuthHeaders()
        }
    );

    return response.data;
};

// Clear entire cart
export const clearCart = async () => {
    const response = await apiClient.delete(
        "/gateway/cart",
        {
            headers: getAuthHeaders()
        }
    );

    return response.data;
};