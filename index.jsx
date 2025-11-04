import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ title: "", content: "" });

  useEffect(() => {
    fetch("http://localhost:8000/api/posts")
    .then(res => res.json())
    .then(data => setPosts(data))
    .catch(err => console.error("Error fetching posts:", err));
  }, []);

  const fetchPosts = async () => {
    const res = await axios.get("http://localhost:8000/posts");
    setPosts(res.data);
  };

  const fetchUser = async () => {
    const res = await axios.get("http://localhost:8000/currentUser", { withCredentials: true });
    setUser(res.data.user);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8000/create", form, { withCredentials: true });
    setForm({ title: "", content: "" });
    fetchPosts();
  };

  const handleDelete = async (id) => {
    await axios.post(`http://localhost:8000/delete/${id}`, {}, { withCredentials: true });
    fetchPosts();
  };

  return (
    <div className="container">
      <h1>Mini Blog</h1>

      {user ? (
        <form onSubmit={handleSubmit} className="post-form">
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            required
          />
          <textarea
            name="content"
            placeholder="Write your post..."
            value={form.content}
            onChange={handleChange}
            required
          />
          <button type="submit">Post</button>
        </form>
      ) : (
        <p>Please sign in to create posts!</p>
      )}

      <hr />
      <h2>All Posts</h2>

      {posts.length === 0 && <p>No posts yet!</p>}

      {posts.map((post) => (
        <div key={post.id} className="post">
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <small>
            By {post.author} on {new Date(post.createdat).toLocaleString()}
          </small>
          {user && post.author === user.username && (
            <>
              <button onClick={() => handleDelete(post.id)}>Delete</button>
              <Link to={`/edit/${post.id}`}>Edit</Link>
            </>
          )}
        </div>
      ))}
    </div>
  );
}