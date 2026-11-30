import { Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Protected from "./components/Protected";
import Home from "./pages/Home";
import Listing from "./pages/Listing";
import Detail from "./pages/Detail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Listing />} />
          <Route path="/products/:id" element={<Detail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/checkout" element={<Protected><Checkout /></Protected>}/>
          <Route path="*" 
            element={<section className="wrap"><h1>404 - Page not found</h1>
            <Link to="/">Go Home</Link></section>}/>
        </Routes>
      </main>
      <footer>Everyday Store · React Final Project</footer>
    </>
  );
}
export default App;
