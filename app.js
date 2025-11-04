import express from "express";
import path from "path";
import session from "express-session";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
const PORT = 8000;

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Session setup
app.use(
  session({
    secret: "supersecretkey",
    resave: false,
    saveUninitialized: true,
  })
);

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));
app.use(express.static(path.join(process.cwd(), "public")));

// Temporary posts data (mock data)
let allPosts = [
  {
    id: 1,
    title: "Welcome to the Blog!",
    content: "This is your first post. You can edit or delete it anytime.",
    author: "Admin",
    created_at: new Date(),
  },
  {
    id: 2,
    title: "Second Post Example",
    content: "This is another example post.",
    author: "Estrella",
    created_at: new Date("2024-10-15"),
  },
];

// Home page
app.get("/", (req, res) => {
  const posts = allPosts.map((post) => ({
    ...post,
    created_at: new Date(post.created_at),
  }));
  res.render("index", { posts, user: req.session.user || null });
});

// Sign In page
app.get("/signin", (req, res) => {
  res.render("signin", { user: req.session.user || null });
});

// Sign Up page
app.get("/signup", (req, res) => {
  res.render("signup", { user: req.session.user || null });
});

// Edit post page
app.get("/edit/:id", (req, res) => {
  const post = allPosts.find((p) => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).send("Post not found");
  res.render("edit", { post, user: req.session.user || null });
});

// New post form
app.get("/new-post", (req, res) => {
  res.render("new-post", { user: req.session.user || null });
});

// Create new post
app.post("/new-post", (req, res) => {
  const { title, content } = req.body;
  if (!title || !content)
    return res.status(400).send("Title and content are required.");

  const newPost = {
    id: allPosts.length ? allPosts[allPosts.length - 1].id + 1 : 1,
    title,
    content,
    author: req.session.user?.username || "Anonymous",
    created_at: new Date(),
  };

  allPosts.push(newPost);
  res.redirect("/");
});

// Update existing post
app.post("/edit/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const { title, content } = req.body;
  const post = allPosts.find((p) => p.id === postId);

  if (!post) return res.status(404).send("Post not found");

  post.title = title;
  post.content = content;
  res.redirect("/");
});

// Delete post
app.post("/delete/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  allPosts = allPosts.filter((p) => p.id !== postId);
  res.redirect("/");
});

// Sign In handler
app.post("/signin", (req, res) => {
  const { username } = req.body;
  req.session.user = { username };
  res.redirect("/");
});

// Sign Up handler
app.post("/signup", (req, res) => {
  const { username } = req.body;
  req.session.user = { username };
  res.redirect("/");
});

// --- Sign Out Route ---
app.get("/signout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error("Error signing out:", err);
      return res.status(500).send("Error signing out.");
    }
    res.redirect("/signin");
  });
});

//  Logout
app.get("/logout", (req, res) => {
  req.session.destroy(() => res.redirect("/"));
});

// Start server
app.listen(PORT, () => {
  console.log(` Backend running at http://localhost:${PORT}`);
});