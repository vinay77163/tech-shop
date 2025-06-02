import Home from "../Pages/HomePage/Home";
import { Route, Routes } from "react-router-dom";
import Details from "../Pages/ProductDetails/Details";
// import Cart from "../Pages/cartItems/Cart";
import Cart from "../Pages/CartItems/Cart";
import BrowseProducts from "../Pages/BrowseAllProducts/BrowseProducts";

function Routers() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/products-details/:id" element={<Details />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/browserProducts" element={<BrowseProducts />} />
      </Routes>
    </div>
  );
}

export default Routers;
