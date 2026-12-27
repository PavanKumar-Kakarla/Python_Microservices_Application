import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";


function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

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
        setSuccess("");
        setLoading(true);

        try {

            const response = await registerUser(formData);

            console.log("Registration successful:", response);

            setSuccess("Account created successfully!");

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (err) {

            console.error("Registration Failed:", err);

            const responseData = err.response?.data;

            setError(
                responseData?.message ||
                responseData?.detail ||
                "Registration failed. Please try again."
            );

        } finally {
            setLoading(false);
        }

    };

    return (
        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-md-5 col-lg-4">

                    <div className="card shadow bordor-0">

                        <div className="card-body p-4">

                            <h3 className="text-center mb-4">
                                Create Account
                            </h3>

                            <p className="text-center text-muted">
                                Join ShopSphere today
                            </p>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="alert alert-success">
                                    {success}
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
                                        placeholder="Create a password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        minLength={8}
                                        required
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >
                                    {loading
                                        ? "Creating account..."
                                        : "Register"
                                    }
                                </button>

                            </form>

                            <div className="text-center mt-3">

                                <span>Already have an account? </span>

                                <Link to="/login">
                                    Login
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );

}


export default Register;