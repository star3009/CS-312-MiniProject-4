import React, { useState} from "react";
import axios from "axios";
import { useNavigate} from "react-router-dom";

export default function Signin() {
    const [credentials, setCredentials] = useState({ username:"", password:""});
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({... credentials, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:8000/signin", credentials, {withCredentials: true});
            navigate("/");
        } catch(err) {
            setError("Invalid username or password");
        }
    };

    return (
        <div className="container">
            <h1>Sign In</h1>
            <form onSubmit = {handleSumbit}>
                <input
                    type ="text"
                    name="username"
                    placeholder="Username"
                    value={credentials.username}
                    onChange={handleChange}
                    required
                /> 
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={credentials.password}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Sign In</button>
            </form>
            {erro && <p className="error">{error}</p>}
        </div>
    );
}