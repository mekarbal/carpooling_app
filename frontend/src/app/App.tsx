import { Routes, Route } from "react-router-dom";
import Box from "@mui/material/Box";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import PrivateRoute from "../features/auth/components/PrivateRoute";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Search from "../pages/Search";
import PublishTrip from "../pages/PublishTrip";
import TripDetails from "../pages/TripDetails";
import MyBookings from "../pages/MyBookings";
import MyTrips from "../pages/MyTrips";
import Profile from "../pages/Profile";
import { useRealtimeNotifications } from "../features/notifications/useRealtimeNotifications";

export default function App() {
  useRealtimeNotifications();

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <Box component="main" sx={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recherche" element={<Search />} />
          <Route path="/connexion" element={<Login />} />
          <Route path="/inscription" element={<Register />} />
          <Route path="/trajets/:id" element={<TripDetails />} />
          <Route
            path="/publier"
            element={
              <PrivateRoute>
                <PublishTrip />
              </PrivateRoute>
            }
          />
          <Route
            path="/mes-reservations"
            element={
              <PrivateRoute>
                <MyBookings />
              </PrivateRoute>
            }
          />
          <Route
            path="/mes-trajets"
            element={
              <PrivateRoute>
                <MyTrips />
              </PrivateRoute>
            }
          />
          <Route
            path="/profil"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
        </Routes>
      </Box>
      <Footer />
    </Box>
  );
}
