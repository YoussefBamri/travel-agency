import React, { useEffect, useState, createContext, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { LanguageProvider } from './context/LanguageContext';
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Recommend from "./components/Recommend";
import ScrollToTop from "./components/ScrollToTop";
import Services from "./components/Services";
import Connect from "./components/Connect";
import AddItemForm from "./components/AddItemForm";
import RegistrationForm from "./components/RegistrationForm";
import AdminDashboard from "./components/AdminDashboard";
import AddHotelForm from "./components/AddHotelForm";
import EditHotelForm from "./components/EditHotelForm";
import HotelResults from "./pages/HotelResults";
import HotelDetails from "./pages/HotelDetails";
import Promos from "./components/Promos";
import scrollreveal from "scrollreveal";
import Destination4 from "./assets/Destination4.png";
import Destination5 from "./assets/Destination5.png";
import Destination6 from "./assets/Destination6.png";
import EditTripForm from "./components/EditTripForm";
import SignIn from "./components/signin";
import AddTripForm from "./components/AddTripForm";
import AddHotel from "./components/AddHotel";
import authService from "./api/auth"; 
import Avis from "./components/Avis"; 
import AccountDetails from './components/AccountDetails';

// Security Context for managing authentication
const SecurityContext = createContext();

// Nouveau context pour gérer l'état du popup AccountDetails
export const AccountContext = createContext();

function SecurityProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState( authService.isAuthenticated());
  const [isAdmin, setIsAdmin] = useState(authService.isAdmin());

  const navigate = useNavigate();

  useEffect(() => {
    
    const checkAuthStatus = async () => {
      const adminStatus = await authService.isAdmin();
      const authStatus = await authService.isAuthenticated();
      setIsAdmin(adminStatus);
      setIsAuthenticated(authStatus);
    };
    checkAuthStatus();
  }, [navigate,localStorage.getItem('token')]);

  return (
    <SecurityContext.Provider value={{ isAuthenticated, isAdmin }}>
      {children}
    </SecurityContext.Provider>
  );
}

function ProtectedRoute({ children }) {
  const { isAdmin } = useContext(SecurityContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin) {
      navigate("/connect"); 
    }
  }, [isAdmin, navigate]);

  return isAdmin ? children : null; 
}

function UserProtRoute({ children }) {
  const { isAuthenticated } = useContext(SecurityContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/connect"); 
    }
  }, [isAuthenticated, navigate]);

  return isAuthenticated ? children : null; 
}

function Preventrelogin({ children }) {
  const { isAuthenticated } = useContext(SecurityContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/"); 
    }
  }, [isAuthenticated, navigate]);

  return !isAuthenticated ? children : null;
}

export default function App() {
  const [data, setData] = useState([
    { id: 1, location: "Paris", description: "Explore the Eiffel Tower" },
    { id: 2, location: "New York", description: "Visit Times Square" },
    { id: 3, location: "Tokyo", description: "Experience Shibuya Crossing" },
  ]);
  const [filteredData, setFilteredData] = useState(data);

  const [hotels] = useState([
    {
      image: Destination4,
      title: "Hotel El Djazair",
      location: "Alger",
      subTitle: "Hôtel 5 étoiles au cœur d'Alger avec piscine et spa.",
      price: 150,
      currency: "€",
    },
    {
      image: Destination5,
      title: "Bora Bora Resort",
      location: "Bora Bora",
      subTitle: "Experience the beauty of Bora Bora with our luxury resort...",
      price: 3500,
      currency: "$",
    },
    {
      image: Destination6,
      title: "London Palace",
      location: "London",
      subTitle: "Stay in the heart of London, close to all attractions...",
      price: 900,
      currency: "£",
    },
    {
      image: Destination4,
      title: "Marina Bay Sands",
      location: "Singapore",
      subTitle: "Luxury hotel with infinity pool and stunning city views in Singapore.",
      price: 220,
      currency: "$",
    },
  ]);

  const [showAccountDetails, setShowAccountDetails] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Simuler la récupération des données utilisateur - à remplacer par un vrai appel API
    if (authService.isAuthenticated()) {
      setUserDetails({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+33 6 12 34 56 78'
      });
      // Simuler la récupération des réservations - à remplacer par un vrai appel API
      setBookings([
        {
          hotelName: 'Grand Hôtel Paris',
          status: 'Confirmé',
          checkIn: '2025-06-01',
          checkOut: '2025-06-05',
          totalPrice: 800
        }
      ]);
    }
  }, []);

  const handleSearch = (query) => {
    setFilteredData(data.filter((item) =>
      item.location.toLowerCase().includes(query.toLowerCase())
    ));
  };

  useEffect(() => {
    const sr = scrollreveal({
      origin: "top",
      distance: "60px",
      duration: 1500,
      reset: false,
    });
    sr.reveal("nav, #hero, #services, #recommend, footer", {
      opacity: 0,
      interval: 200,
    });
  }, []);

  return (
    <LanguageProvider>
      <Router>
        <SecurityProvider>
          <AccountContext.Provider value={{ showAccountDetails, setShowAccountDetails, userDetails, bookings }}>
            <ScrollToTop />
            {showAccountDetails && (
              <AccountDetails
                isOpen={showAccountDetails}
                onClose={() => setShowAccountDetails(false)}
                userDetails={userDetails}
                bookings={bookings}
              />
            )}
            <Routes>
              <Route
                path="/"
                element={
                  <MainLayout>
                    <Hero onSearch={handleSearch} />
                    <Services />
                    <Recommend data={filteredData} />
                  </MainLayout>
                }
              />
              <Route
                path="/hotels"
                element={
                  <MainLayout>
                    <HotelResults />
                  </MainLayout>
                }
              />
              <Route
                path="/hotel/:id"
                element={
                  <MainLayout>
                    <HotelDetails />
                  </MainLayout>
                }
              />
              <Route path="/register/:destination" element={<UserProtRoute><RegistrationForm /></UserProtRoute>} />
              <Route path="/connect" element={<Preventrelogin><Connect /></Preventrelogin>} />
              <Route path="/signin" element={<Preventrelogin><SignIn /></Preventrelogin>} />
              <Route path="/admin-dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
              <Route path="/add-item" element={<ProtectedRoute><AddTripForm /></ProtectedRoute>} />
              <Route path="/add-hotel" element={<ProtectedRoute><AddHotel /></ProtectedRoute>} />
              <Route path="/edit-trip" element={<ProtectedRoute><EditTripForm /></ProtectedRoute>} />
              <Route path="/edit-hotel" element={<ProtectedRoute><EditHotelForm /></ProtectedRoute>} />
              <Route path="/promos" element={<MainLayout><Promos /></MainLayout>} />
              <Route path="/avis" element={<MainLayout><Avis /></MainLayout>} />
            </Routes>
          </AccountContext.Provider>
        </SecurityProvider>
      </Router>
    </LanguageProvider>
  );
}

// Layout principal avec Navbar et Footer
function MainLayout({ children }) {
  return (
    <div style={{ paddingBottom: '120px' }}>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}