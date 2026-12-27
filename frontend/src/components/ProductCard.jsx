import { FaShoppingCart } from "react-icons/fa";

function ProductCard({ product }) {
    return (
        <div className="product-card">

            <div className="product-image">
                <img
                    src={product.image}
                    alt={product.name}
                />
            </div>

            <div className="product-info">
                <h5>{product.name}</h5>

                <p className="product-category">
                    {product.category}
                </p>

                <h4>₹{product.price}</h4>

                <button className="add-cart-button">
                    <FaShoppingCart /> Add to Cart
                </button>
            </div>

        </div>
    );
}

export default ProductCard;