
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { loginUser, getCurrentUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {

            // Step 1: Login API
            // const tokenResponse = await loginUser(formData);

            // const accessToken = tokenResponse.access_token;
            // const refreshToken = tokenResponse.refresh_token;

            // // Step 2: Get current user details
            // const user = await getCurrentUser(accessToken);

            // // Step 3: Store authentication information
            // localStorage.setItem("access_token", accessToken);
            // localStorage.setItem("refresh_token", refreshToken);
            // localStorage.setItem("user", JSON.stringify(user));

            await login(formData);

            // Navigate after successful authentication
            navigate("/");

        } catch (err) {

            console.error("Login failed:", err);

            const responseData = err.response?.data;

            setError(
                responseData?.message ||
                responseData?.detail ||
                "Login failed. Please check your credentials."
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-md-5 col-lg-4">

                    <div className="card shadow border-0">

                        <div className="card-body p-4">

                            <h3 className="text-center mb-4">
                                Welcome Back
                            </h3>

                            <p className="text-center text-muted">
                                Login to your ShopSphere account
                            </p>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >
                                    {loading
                                        ? "Logging in..."
                                        : "Login"
                                    }
                                </button>

                            </form>

                            <div className="text-center mt-3">

                                <span>Don't have an account? </span>

                                <Link to="/register">
                                    Register
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Login;