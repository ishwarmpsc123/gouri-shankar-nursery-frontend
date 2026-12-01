
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProductList from "./Componant/ProductList.jsx";
import SeedList from "./Componant/SeedList.jsx";
import PotList from "./Componant/PotList.jsx";

import LoginPopup from "./Componant/LoginPopup.jsx";
import Register from "./Componant/Register.jsx";
import Home from "./Componant/Home.jsx";
import Navbar from "./Componant/Navbar.jsx";
import Footer from "./Componant/Footer.jsx";
import PayNow from "./Componant/PayNow.jsx";
import FertilizerList from "./Componant/FertilizerList.jsx";
import GardenToolsList from "./Componant/GardenToolsList.jsx";
import PestControlList from "./Componant/PestControlList.jsx";
import Checkout from "./Componant/Checkout.jsx";

import MyProfile from "./Componant/MyProfile.jsx";
import ScrollToTop from "./Componant/ScrollToTop.jsx";

// New Subcategory Component
import SubcategoryProducts from "./Componant/SubcategoryProducts.jsx";

function App() {
  return (
    <BrowserRouter>

      {/* Smooth Scroll on Page Change */}
      <ScrollToTop />

      <Navbar />

      <Routes>

        <Route path="/" element={<ProductList />} />

        <Route path="/seeds" element={<SeedList />} />

        <Route path="/pots" element={<PotList />} />

        <Route path="/login" element={<LoginPopup />} />

        <Route path="/register" element={<Register />} />

        <Route path="/home" element={<Home />} />

        <Route path="/payPage" element={<PayNow />} />

        <Route path="/fertilizers" element={<FertilizerList />} />

        <Route path="/gardenTools" element={<GardenToolsList />} />

        <Route path="/pestControl" element={<PestControlList />} />

        <Route path="/checkout" element={<Checkout />} />

        {/* My Profile Page */}
        <Route path="/profile" element={<MyProfile />} />

        {/* Subcategory Products Page */}
        <Route path="/subcategory" element={<SubcategoryProducts />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
