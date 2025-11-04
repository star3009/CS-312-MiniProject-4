import React, {useSite} from "react";
import axio from "axios";
import {useNavigate} from "react-router-dom"

export default function Signup() {
    const [userData, setUserData] = useState({username: "", name:"", password:""});
    const navigate= useNavigate();

    const handleChange = (e) => {
        setUserData({ ...userData, [e.target.name]: e.target.value});
    };

    const handleSumbit = async (e) => {
        e.preventDefault();
        await axios.post("http://localhost:8000/signup", userData);
        navigate("/signin");
    };

    return (
        <div className="container">
            <h1>Sign Up</h1>
            <form onSubmit ={handleSubmit}>
                <input 
                    type = "text"
                    name="username"
                    placeholder="Username"
                    value={userData.username}
                    onChange = {handlechange}
                    required
                /> 
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={userData.name}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                />
                <button type="submit">Sign Up</button>
            </form>
        </div>
    );
}