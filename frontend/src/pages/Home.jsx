import ProductCard from "../components/ProductCard";

const products = [
    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 55000,
        image: "https://placehold.co/400x300?text=Laptop"
    },
    {
        id: 2,
        name: "Wireless Mouse",
        category: "Accessories",
        price: 799,
        image: "https://placehold.co/400x300?text=Mouse"
    },
    {
        id: 3,
        name: "Headphones",
        category: "Electronics",
        price: 1999,
        image: "https://placehold.co/400x300?text=Headphones"
    },
    {
        id: 4,
        name: "Keyboard",
        category: "Accessories",
        price: 1499,
        image: "https://placehold.co/400x300?text=Keyboard"
    }
];

function Home() {
    return (
        <div>

            <section className="hero-section">
                <div className="container">
                    <h1>Discover Your Next Favorite</h1>

                    <p>
                        Everything you need, all in one place.
                    </p>

                    <button className="btn btn-warning btn-lg">
                        Explore Products
                    </button>
                </div>
            </section>

            <section className="container products-section">

                <h2>Featured Products</h2>

                <div className="row g-4">

                    {products.map((product) => (
                        <div
                            className="col-12 col-sm-6 col-lg-3"
                            key={product.id}
                        >
                            <ProductCard product={product} />
                        </div>
                    ))}

                </div>

            </section>

        </div>
    );
}

export default Home;