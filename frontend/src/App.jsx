import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Faq from "./pages/Faq";
import Locations from "./pages/Locations";
import LocationDetails from "./pages/LocationDetails";
import Tours from "./pages/Tours";
import TourDetails from "./pages/TourDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyBookings from "./pages/MyBookings";
import Payment from "./pages/Payment";
import Profile from "./pages/Profile";
import Dashboard from "./pages/admin/Dashboard";
import ManageLocations from "./pages/admin/ManageLocations";
import ManageTours from "./pages/admin/ManageTours";
import ManageBookings from "./pages/admin/ManageBookings";
import ManageUsers from "./pages/admin/ManageUsers";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

function App() {
  return (
      <>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/locations/:id" element={<LocationDetails />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/tours/:id" element={<TourDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
              path="/my-bookings"
              element={
                <ProtectedRoute>
                  <MyBookings />
                </ProtectedRoute>
              }
          />
          <Route
              path="/my-bookings/:id/pay"
              element={
                <ProtectedRoute>
                  <Payment />
                </ProtectedRoute>
              }
          />

          <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
          />

          <Route
              path="/admin"
              element={
                <AdminRoute>
                  <Dashboard />
                </AdminRoute>
              }
          />
          <Route
              path="/admin/locations"
              element={
                <AdminRoute>
                  <ManageLocations />
                </AdminRoute>
              }
          />
          <Route
              path="/admin/tours"
              element={
                <AdminRoute>
                  <ManageTours />
                </AdminRoute>
              }
          />
          <Route
              path="/admin/bookings"
              element={
                <AdminRoute>
                  <ManageBookings />
                </AdminRoute>
              }
          />
          <Route
              path="/admin/users"
              element={
                <AdminRoute>
                  <ManageUsers />
                </AdminRoute>
              }
          />
        </Routes>
        <Footer />
      </>
  );
}

export default App;
