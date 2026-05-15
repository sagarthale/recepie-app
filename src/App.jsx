import React from "react";
import Navbar from "./componet/Navbar";
import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import RecipeList from "./componet/RecipeList";
import RecepiesDetail from "./componet/RecepiesDetail";

const App = () => {
  console.log("hello world")
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<RecipeList />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Recipe/:id" element={<RecepiesDetail/>}></Route>
     
      </Routes>
     
    </div>
  );
};

export default App;
