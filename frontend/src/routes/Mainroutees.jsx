import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Product from "../pages/Product";
import Profile from "../pages/Profile";
import WishList from "../pages/Wishlist";
import Order from "../pages/Order";
import Cart from "../pages/Cart";
import SignUp from "../components/SignUp";
import SignIn from "../components/SignIn";
import AuthRoute from "./AuthRoute";
import GuestRoute from "./GuestRoute";
import EditProfile from "../components/EditProfile";
import MyPurchases from "../components/MyPurchases";
import WishListHistory from "../components/WishListHistory";
import ChangePassword from "../components/ChangePassword";
import ProductDetail from "../components/ProductDetail";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { asyncGetProducts } from "../store/actions/productActions";
//import { logout } from "../store/reducers/userSlice";

const Mainroutees = () => {
  const { user } = useSelector((state) => state.user);

  const dispatch = useDispatch();

  useEffect(() => {
    if (user) {
      dispatch(asyncGetProducts());
    }
  }, [user]);
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <GuestRoute>
              <Home />
            </GuestRoute>
          }
        />

        <Route path="/product/:id" element={<ProductDetail />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Auth-protected routes */}
        <Route
          path="/products"
          element={
            <AuthRoute>
              <Product />
            </AuthRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <AuthRoute>
              <Order />
            </AuthRoute>
          }
        />

        {/* Profile sidebar — nested routes render inside <Outlet /> */}
        <Route
          path="/profile"
          element={
            <AuthRoute>
              <Profile />
            </AuthRoute>
          }
        >
          {/* Default redirect: /profile → /profile/edit */}
          <Route index element={<Navigate to="edit" replace />} />
          <Route path="edit" element={<EditProfile />} />
          <Route path="my-purchases" element={<MyPurchases />} />
          <Route path="wishlists-history" element={<WishListHistory />} />
          <Route path="password" element={<ChangePassword />} />
          <Route
            path="addresses"
            element={
              <div className="p-8 text-slate-500 italic text-center">
                <p className="text-4xl mb-4">📍</p>
                <p>Address Book coming soon.</p>
              </div>
            }
          />
        </Route>

        {/* Signin / Signup — blocked for logged-in users */}
        <Route
          path="/profile/signup"
          element={
            <GuestRoute>
              <SignUp />
            </GuestRoute>
          }
        />
        <Route
          path="/profile/signin"
          element={
            <GuestRoute>
              <SignIn />
            </GuestRoute>
          }
        />

        <Route path="/wishlists" element={<WishList />} />
        <Route path="/carts" element={<Cart />} />
      </Routes>
    </div>
  );
};

export default Mainroutees;
