import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from "./customer/component/HomePage/MainPage";
import Navigation from "./customer/component/Navbar/Navigation";
import Footer from "./customer/component/Footer/Footer";
import { useState } from "react";
import CartPage from "./customer/component/AddToCart/CartPage";
import CheckOutPage from "./customer/component/CheckOut/CheckOutPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LoginPage from "./customer/component/LoginPage/LoginPage";
import Registration from "./customer/component/Registration/Registration";
import GiftCard from "./customer/component/GiftCardPage/GiftCard";
import GameTopupPage from "./customer/component/GameTopUpPage/GameTopupPage";
import Shop from "./customer/component/ShopPage/Shop";
import ContactUs from "./customer/component/ContactPage/ContactUs";
import SingleMainPage from "./customer/component/SinglePage/SingleMainPage";
import Profile from "./customer/component/Profile/Profile";
import Orders from "./customer/component/Profile/Orders";
import AccountDetails from "./customer/component/Profile/AccountDetails";
import OrderDetails from "./customer/component/Profile/OrderDetails";
import AddressPage from "./customer/component/Profile/AddressPage";
import AdminDashboard from "./customer/component/AdminDashboard/AdminDashboard";
import Category from "./customer/component/AdminDashboard/Category";
import AddProducts from "./customer/component/AdminDashboard/AddProducts";
import AllProduct from "./customer/component/AdminDashboard/AllProduct";
import UpdateProduct from "./customer/component/AdminDashboard/UpdateProduct";
import CustomerOrder from "./customer/component/AdminDashboard/CustomerOrder";
import OrderDelivery from "./customer/component/AdminDashboard/OrderInfo";
import NoteSelection from "./customer/component/AdminDashboard/NoteSelection";
import AdminAllReviews from "./customer/component/AdminDashboard/Review";


function App() {

  const [cart, setCart] = useState([])


  return (
    <BrowserRouter>
      <div className="all col-span-12 w-full bg-no-repeat bg-center bg-cover bg-gray-900" >
        <div className="transparents max-w-screen">
          <Navigation cart={cart} setCart={setCart} />
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/:title" element={<SingleMainPage cart={cart} setCart={setCart} />} />
            <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
            <Route path="/check-out" element={<CheckOutPage cart={cart} setCart={setCart} />} />
            <Route path="/log-in" element={<LoginPage />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/git-card" element={<GiftCard />} />
            <Route path="/games-top-up" element={<GameTopupPage />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/contact" element={<ContactUs />} />

            <Route path="/profile" element={<Profile />} />
            <Route path="/order-info" element={<Orders cart={cart} setCart={setCart} />} />
            <Route path="/account-details" element={<AccountDetails />} />
            <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
            <Route path="/order/:id" element={<OrderDetails />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/address" element={<AddressPage />} />

            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/category" element={<Category />} />
            <Route path="/admin/add-products" element={<AddProducts />} />
            <Route path="/admin/create-products" element={<AllProduct />} />
            <Route path="/admin/update-products/:slug" element={<UpdateProduct />} />
            <Route path="/admin/all-orders" element={<CustomerOrder />} />
            <Route path="/admin/Order-delivery/:orderId" element={<OrderDelivery />} />
            <Route path="/admin/note-selection" element={<NoteSelection />} />
            <Route path="/admin/reviews" element={<AdminAllReviews />} />
          </Routes>
          <ToastContainer
            position="top-right"
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
          <Footer />
        </div>
      </div>


    </BrowserRouter>
  )
}

export default App
