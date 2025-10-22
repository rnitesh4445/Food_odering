import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import "bootstrap-icons/font/bootstrap-icons.css";

import Header from "./components/Header/Header.jsx";
import Body from "./components/Body/Body.jsx";
import About from "./components/Header/About.jsx";
import Menu from "./components/Menu/Menu.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserContext from "./components/context/UserContext.js";
import UserContextProvider from "./components/context/UserContextProvider.jsx";
import Footer from "./components/Footer/Footer.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserContextProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Body />} />
          <Route path="/menu/:resid" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<h1>Url is not found</h1>} />
          
        </Routes>
        <Footer/>
      </BrowserRouter>
    </UserContextProvider>
  
  </StrictMode>
);
