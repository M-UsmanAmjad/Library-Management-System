import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

const navigate = useNavigate();

const [formData, setFormData] = useState({
    email: "",
    password: ""
});

const [message, setMessage] = useState("");
const [loading, setLoading] = useState(false);

const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });
};

const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {

        const response = await API.post(
            "/auth/login",
            formData
        );

        localStorage.setItem(
            "token",
            response.data.token
        );

        localStorage.setItem(
            "role",
            response.data.role
        );

        localStorage.setItem(
            "name",
            response.data.name
        );

        setMessage("Login Successful");

        setFormData({
            email: "",
            password: ""
        });

        if (response.data.role === "admin") {
            navigate("/dashboard");
        } else {
            navigate("/dashboard");
        }

    } catch (error) {

        setMessage(
            error.response?.data?.message ||
            "Login Failed"
        );

    } finally {

        setLoading(false);

    }
};

return (
    <div>
        <h1>Login</h1>

        <form onSubmit={handleSubmit}>

            <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={handleChange}
                required
            />

            <br /><br />

            <input
                type="password"
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
                required
            />

            <br /><br />

            <button
                type="submit"
                disabled={loading}
            >
                {loading ? "Logging In..." : "Login"}
            </button>

        </form>

        <p>{message}</p>

    </div>
);

}

export default Login;
