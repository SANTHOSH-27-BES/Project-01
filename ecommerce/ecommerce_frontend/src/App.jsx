import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";


import AdminLayout from "./pages/admin/AdminLayout";
import AdminProductList from "./pages/admin/AdminProductList";
import AdminAddProduct from "./pages/admin/AdminAddProduct";
import AdminEditProduct from "./pages/admin/AdminEditProduct";


import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";


import { AuthProvider } from "./context/AuthContext";


function App() {
  return (
    <AuthProvider>

        <Navbar />

        <Routes>

          
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetails />} />

        
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route path="add-product" element={<AdminAddProduct />} />
            <Route path="products" element={<AdminProductList />} />
            <Route path="edit-product/:id" element={<AdminEditProduct />} />
          </Route>

        </Routes>
        <Footer/>
            
    </AuthProvider>
    
  );
}

export default App;
