import React from "react";
import {Browserrouter as Router, Routes, Route} from "react-router-dom";
import Home from "./components/Home";
import EditPost from "./components/EditPost";
import Signin from "./components/ Signin";
import Signup from "./components/ Signup";

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path ="/" element={<Home />} />
                <Route path ="/edit/:id" element={<EditPost />} />
                <Route path="/signin" element={<Signin />} />
                <Route path="/signup" element={<Signup />} />
            </Routes>
        </Router>
    );
}