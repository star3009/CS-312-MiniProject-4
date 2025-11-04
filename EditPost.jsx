import React, { useEffect, useState} from "react";
import axios from "axios";
import { useParams, useNavigate} from "react-router-dom";

export default function EditPost(){
    const {id} = useParams();
    const [post, setPost] = useState({ title:"", content:""});
    const navigate = useNavigate();

    useEffect (() => {
        const fetchPost = async () => {
            const res = await axios.get('http://localhost:8000/posts/${id}');
            setPost (res.data);
        };
        fetchPost();
    }, [id]);

    const handleChange = (e) => {
        setPost({... post, [e.target.name]: e.target.value});
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:8000/update/${id}', post, {withCredentials: true});
        navigate("/");
    };

    return (
        <div className="container">
            <h1>Edit Post</h1>
            <form onSubmit = {handleSubmit} classNam="post-form">
                <input
                    type="text"
                    name="title"
                    value={post.title}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Update</button>
            </form>
            <button onClick={() => navigate("/")}>Back</button>
        </div>
    );
}