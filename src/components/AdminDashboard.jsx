import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { 
  FaHotel, 
  FaPlane, 
  FaTachometerAlt, 
  FaBookmark, 
  FaSignOutAlt,
  FaUsers,
  FaChartLine,
  FaCog,
  FaTrash
} from 'react-icons/fa';
import { MdOutlineMessage, MdPayments } from 'react-icons/md';
import ManageTrips from './ManageTrips';
import ManageHotels from './ManageHotels';
import RecentActivities from './RecentActivities';
import ManageClients from '../pages/ManageClients';

import { render } from "react-dom";

import { BookingCharte } from "./BookingCharte";

import AuthService from '../api/auth';
import AdminService from '../api/admin';
import HotelService from '../api/hotels';
import TripService from '../api/Trips';

import { FaStar, FaRegStar, FaSearch, FaFilter } from 'react-icons/fa';

const StaticReviews = () => (
  <div className="reviews-dashboard">
    <div className="dashboard-header">
      <h2>Customer Reviews</h2>
      <p>Manage and monitor customer feedback from around the world</p>
    </div>
    
    <div className="controls">
      <div className="search-box">
        <FaSearch className="search-icon" />
        <input type="text" placeholder="Search reviews..." />
      </div>
      <div className="filter-dropdown">
        <FaFilter className="filter-icon" />
        <select>
          <option>All Destinations</option>
          <option>Paris</option>
          <option>Tokyo</option>
          <option>New York</option>
        </select>
      </div>
    </div>
    
    <div className="reviews-table-container">
      <table className="reviews-table">
        <thead>
          <tr>
            <th>Traveler</th>
            <th>Destination</th>
            <th>Date</th>
            <th>Rating</th>
            <th>Experience</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <div className="traveler-info">
                <div className="avatar">AM</div>
                <div>
                  <div className="name">Alice Martin</div>
                  <div className="country"><span className="flag">🇨🇦</span> Canada</div>
                </div>
              </div>
            </td>
            <td>
              <div className="destination">
                <span className="flag">🇫🇷</span> Paris
              </div>
            </td>
            <td>Apr 10, 2024</td>
            <td>
              <div className="rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  star <= 5 ? <FaStar key={star} /> : <FaRegStar key={star} />
                ))}
              </div>
            </td>
            <td className="comment">"Amazing trip, highly recommend! The Eiffel Tower at sunset was magical."</td>
            <td>
              <button className="action-btn delete">
                <FaTrash />
              </button>
              
            </td>
          </tr>
          <tr>
            <td>
              <div className="traveler-info">
                <div className="avatar">JD</div>
                <div>
                  <div className="name">John Doe</div>
                  <div className="country">United States</div>
                </div>
              </div>
            </td>
            <td>
              <div className="destination">
                <span className="flag">🇯🇵</span> Tokyo
              </div>
            </td>
            <td>Mar 22, 2024</td>
            <td>
              <div className="rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  star <= 4 ? <FaStar key={star} /> : <FaRegStar key={star} />
                ))}
              </div>
            </td>
            <td className="comment">"Great cultural experience, but the hotel location could be better. The sushi tour was incredible!"</td>
            <td>
              <button className="action-btn delete">
                <FaTrash />
              </button>
             
            </td>
          </tr>
          <tr>
            <td>
              <div className="traveler-info">
                <div className="avatar">SD</div>
                <div>
                  <div className="name">Sophie Dubois</div>
                  <div className="country">France</div>
                </div>
              </div>
            </td>
            <td>
              <div className="destination">
                <span className="flag">🇺🇸</span> New York
              </div>
            </td>
            <td>Feb 15, 2024</td>
            <td>
              <div className="rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  star <= 5 ? <FaStar key={star} /> : <FaRegStar key={star} />
                ))}
              </div>
            </td>
            <td className="comment">"Unforgettable journey! The Broadway show tickets arranged by the agency were perfect."</td>
            <td>
              <button className="action-btn delete">
                <FaTrash />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <style jsx>{`
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
      
      .reviews-dashboard {
        font-family: 'Poppins', sans-serif;
        background: #ffffff;
        border-radius: 16px;
        padding: 2rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        border: 1px solid rgba(0, 0, 0, 0.05);
        position: relative;
        overflow: hidden;
      }
      
      .reviews-dashboard::before {
        content: "";
        position: absolute;
        top: 0;
        right: 0;
        width: 200px;
        height: 200px;
        background: radial-gradient(circle, rgba(52, 152, 219, 0.1) 0%, rgba(0,0,0,0) 70%);
      }
      
      .dashboard-header {
        margin-bottom: 2rem;
      }
      
      .dashboard-header h2 {
        font-size: 1.8rem;
        font-weight: 700;
        color: #2c3e50;
        margin-bottom: 0.5rem;
      }
      
      .dashboard-header p {
        color: #7f8c8d;
        font-size: 0.95rem;
      }
      
      .controls {
        display: flex;
        gap: 1rem;
        margin-bottom: 1.5rem;
      }
      
      .search-box {
        flex: 1;
        position: relative;
      }
      
      .search-box input {
        width: 100%;
        padding: 0.8rem 1rem 0.8rem 2.5rem;
        border: 1px solid #e0e6ed;
        border-radius: 8px;
        font-size: 0.95rem;
        transition: all 0.3s ease;
        background-color: #f8fafc;
      }
      
      .search-box input:focus {
        outline: none;
        border-color: #3498db;
        box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
        background-color: #fff;
      }
      
      .search-icon {
        position: absolute;
        left: 1rem;
        top: 50%;
        transform: translateY(-50%);
        color: #7f8c8d;
      }
      
      .filter-dropdown {
        position: relative;
      }
      
      .filter-dropdown select {
        padding: 0.8rem 1rem 0.8rem 2.5rem;
        border: 1px solid #e0e6ed;
        border-radius: 8px;
        font-size: 0.95rem;
        appearance: none;
        background-color: #f8fafc;
        cursor: pointer;
        min-width: 200px;
      }
      
      .filter-dropdown select:focus {
        outline: none;
        border-color: #3498db;
        box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
        background-color: #fff;
      }
      
      .filter-icon {
        position: absolute;
        left: 1rem;
        top: 50%;
        transform: translateY(-50%);
        color: #7f8c8d;
      }
      
      .reviews-table-container {
        overflow-x: auto;
      }
      
      .reviews-table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
      }
      
      .reviews-table thead th {
        background-color: #f8fafc;
        color: #4a5568;
        font-weight: 600;
        text-align: left;
        padding: 1rem;
        position: sticky;
        top: 0;
        z-index: 10;
      }
      
      .reviews-table tbody tr {
        transition: all 0.2s ease;
      }
      
      .reviews-table tbody tr:hover {
        background-color: #f8fafc;
      }
      
      .reviews-table tbody td {
        padding: 1rem;
        border-bottom: 1px solid #edf2f7;
        vertical-align: middle;
      }
      
      .traveler-info {
        display: flex;
        align-items: center;
        gap: 1rem;
      }
      
      .avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: linear-gradient(135deg, #3498db 0%, #2c3e50 100%);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
        flex-shrink: 0;
      }
      
      .name {
        font-weight: 600;
        color: #2d3748;
      }
      
      .country {
        font-size: 0.8rem;
        color: #718096;
      }
      
      .destination {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
      }
      
      .flag {
        font-size: 1.2rem;
      }
      
      .rating {
        color: #FFD700;
        display: flex;
        gap: 0.2rem;
      }
      
      .comment {
        color: #4a5568;
        line-height: 1.5;
        font-size: 0.95rem;
      }
      
      .action-btn {
        padding: 0.5rem 1rem;
        border-radius: 6px;
        font-size: 0.85rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        margin-right: 0.5rem;
      }
      
      .delete {
        background-color: #fff5f5;
        color: #e53e3e;
        border: 1px solid #fed7d7;
      }
      
      .delete:hover {
        background-color: #fee2e2;
      }
      
      .feature {
        background-color: #f0fff4;
        color: #38a169;
        border: 1px solid #c6f6d5;
      }
      
      .feature:hover {
        background-color: #c6f6d5;
      }
      
      @media (max-width: 768px) {
        .controls {
          flex-direction: column;
        }
        
        .search-box, .filter-dropdown select {
          width: 100%;
        }
      }
    `}</style>
  </div>
);

export { StaticReviews };

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [countries, setCountries] = useState([]);
  const [newCountry, setNewCountry] = useState('');

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      AuthService.isAdmin()
        .then((response) => {
          if (!response) {
            navigate('/connect',{ state: 'please log in again' });
            setIsLoggedIn(false);
          } else {
            setIsLoggedIn(true);
          }
        })
        .catch((error) => {
          console.error("Error checking admin status:", error);
        });
    }, 4500);

    return () => clearInterval(intervalId); // Cleanup interval on component unmount
  }, [navigate]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    AuthService.logout();
    navigate('/connect');
  };

  const handleAddCountry = () => {
    if (newCountry.trim()) {
      setNewCountry(newCountry.trim());
      AdminService.addCountry(newCountry)
        .then((response) => {
          if (response.ok) {
            setNewCountry(''); // Clear the input field
            TripService.getCountries().then(countries => {
              if (countries) setCountries(countries);
            });
            alert('Country added successfully!');
          } else if (response.status === 400) {
            response.text().then(text => {
              alert('Error: ' + text);
            }
            );
          }
        })
        
    }
  };

  const menuItems = [
    { section: 'Main', items: [
      { id: 'dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
    ]},
    { section: 'Management', items: [
      { id: 'clients', label: 'Clients', icon: <FaUsers /> },
      { id: 'trips', label: 'Trips', icon: <FaPlane /> },
      { id: 'hotels', label: 'Hotels', icon: <FaHotel /> },
      { id: 'reviews', label: 'Reviews', icon: <MdOutlineMessage /> },
    ]},
    { section: 'Reports', items: [
      { id: 'bookings', label: 'Bookings', icon: <FaBookmark /> },
    ]},
  ];
  
  // Données simulées pour le dashboard
  const [dashboardData, setDashboardData] = useState({
    stats: {
      bookings: { total: null, trend: 'up', monthly: '$12,500' },
      hotels: { total: null, featured: 12 },
      trips: { total: null, active: 32 },
      clients: { total: null, monthly: '$34,200' },
      users: { total: null, new: 124 },
      last5MonthBook: null
    },
    recentBookings: [
      { id: 1245, customer: 'Jean Dupont', destination: 'Paris', amount: '$1,200', status: 'confirmed' },
      { id: 1244, customer: 'Marie Lambert', destination: 'Tokyo', amount: '$2,400', status: 'pending' },
      { id: 1243, customer: 'Sophie Martin', destination: 'New York', amount: '$1,800', status: 'confirmed' }
    ]
  });

  React.useEffect(() => {
    const fetchDashboardData = async () => {
      let co = await TripService.getCountries();
      if (co) {
        setCountries(co);
      } else {
        setCountries([]); // Ensure countries is not null
      }

      let stats = await AdminService.getReservationCountThisMonth();
      if (stats?.redirectToLogin) {
        handleLogout();
      }
      if (stats) {
        setDashboardData(prevState => ({
          ...prevState,
          stats: {
            ...prevState.stats,
            bookings: { ...prevState.stats.bookings, total: stats.count || 0 },
          }
        }));
      }

      stats = await HotelService.countAll();
      if (stats) {
        setDashboardData(prevState => ({
          ...prevState,
          stats: {
            ...prevState.stats,
            hotels: { ...prevState.stats.hotels, total: stats || 0 },
          }
        }));
      }

      stats = await TripService.countAll();
      if (stats) {
        setDashboardData(prevState => ({
          ...prevState,
          stats: {
            ...prevState.stats,
            trips: { ...prevState.stats.trips, total: stats || 0 },
          }
        }));
      }

      stats = await AdminService.getRCLast5Month();
      if (stats?.redirectToLogin) {
        handleLogout();
      }
      if (stats) {
        setDashboardData(prevState => ({
          ...prevState,
          stats: {
            ...prevState.stats,
            last5MonthBook: stats || [],
          }
        }));
      }

      stats = await AdminService.getUserNumber();
      if (stats?.redirectToLogin) {
        handleLogout();
      }
      if (stats) {
        setDashboardData(prevState => ({
          ...prevState,
          stats: {
            ...prevState.stats,
            clients: { ...prevState.stats.clients, total: stats || 0 },
          }
        }));
      }
    };
    fetchDashboardData();
  }, []);

  const renderContent = () => {
    switch (activeSection) {
      case 'trips':
        return <ManageTrips />;
      case 'hotels':
        return <ManageHotels />;
      case 'clients':
        return <ManageClients />;
      case 'reviews':
        return <StaticReviews />;
      default:
        return (
          <DashboardContent>
            <DashboardHeader>
              <h1>Tableau de Bord Administratif</h1>
              <p>Bienvenue dans votre espace d'administration Voyage International</p>
            </DashboardHeader>

            <StatsGrid>
              <StatCard color="#4e73df">
                <StatIcon><FaBookmark /></StatIcon>
                <StatContent>
                  <h3>Réservations</h3>
                  <StatNumber>{dashboardData.stats.bookings.total}</StatNumber>
                  <StatTrend trend={dashboardData.stats.bookings.trend}>
                    +{dashboardData.stats.bookings.monthly} ce mois
                  </StatTrend>
                </StatContent>
              </StatCard>

              <StatCard color="#1cc88a">
                <StatIcon><FaHotel /></StatIcon>
                <StatContent>
                  <h3>Hôtels</h3>
                  <StatNumber>{dashboardData.stats.hotels.total}</StatNumber>
                  <StatSub>{dashboardData.stats.hotels.featured} hôtels premium</StatSub>
                </StatContent>
              </StatCard>

              <StatCard color="#36b9cc">
                <StatIcon><FaPlane /></StatIcon>
                <StatContent>
                  <h3>Circuits</h3>
                  <StatNumber>{dashboardData.stats.trips.total}</StatNumber>
                  <StatSub>{dashboardData.stats.trips.active} actifs</StatSub>
                </StatContent>
              </StatCard>

              <StatCard color="#f6c23e">
                <StatIcon><MdPayments /></StatIcon>
                <StatContent>
                  <h3>Clients</h3>
                  <StatNumber>{dashboardData.stats.clients.total}</StatNumber>
                  <StatSub>{dashboardData.stats.clients.monthly} ce mois</StatSub>
                </StatContent>
              </StatCard>
            </StatsGrid>

            <ChartsContainer>
              <MainChart>
                <ChartHeader>
                  <h3>Performances des Réservations</h3>
                  <span>Année 2023</span>
                </ChartHeader>
                <BookingCharte />
              </MainChart>

              <SideCard>
                <ChartHeader>
                  <h3>Activités Récentes</h3>
                  <span>Aujourd'hui</span>
                </ChartHeader>
                <RecentActivities />
              </SideCard>
            </ChartsContainer>

            <RecentBookings>
              <SectionHeader>
                <h3>Dernières Réservations</h3>
                <ViewAll>Voir tout</ViewAll>
              </SectionHeader>
              <BookingsTable>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Client</th>
                    <th>Destination</th>
                    <th>Montant</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData.recentBookings.map(booking => (
                    <tr key={booking.id}>
                      <td>#{booking.id}</td>
                      <td>{booking.customer}</td>
                      <td>{booking.destination}</td>
                      <td>{booking.amount}</td>
                      <td>
                        <StatusBadge status={booking.status}>
                          {booking.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                        </StatusBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </BookingsTable>
            </RecentBookings>
          </DashboardContent>
        );
    }
  };

  return (
    <DashboardContainer>
      <div className="sidebar">
        <div className="brand">
          <FaTachometerAlt /> Admin Panel
        </div>
        <div className="menu">
          {menuItems.map((menuSection) => (
            <div key={menuSection.section}>
              <div className="menu-section">{menuSection.section}</div>
              {menuSection.items.map((item) => (
                <MenuItem
                  key={item.id}
                  active={activeSection === item.id}
                  onClick={() => setActiveSection(item.id)}
                >
                  {item.icon} {item.label}
                </MenuItem>
              ))}
            </div>
          ))}
        </div>
        <div className="country-select">
          <label htmlFor="country">Country List:</label>
          <select id="country" name="country">
            {countries.map((country) => (
              <option key={country.id} value={country.name}>
                {country.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Add a new country"
            value={newCountry}
            onChange={(e) => setNewCountry(e.target.value)}
          />
          <button onClick={handleAddCountry}>Add</button>
        </div>
        <LogoutButton onClick={handleLogout}>
          <FaSignOutAlt /> Déconnexion
        </LogoutButton>
      </div>
      <div className="main-content">
        <HomeButton onClick={() => navigate('/')}>Home</HomeButton>
        {renderContent()}
      </div>
    </DashboardContainer>
  );
}

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Styles
const DashboardContainer = styled.div`
  display: flex;
  min-height: 100vh;

  .sidebar {
    width: 240px;
    background: #4e73df;
    padding: 1rem 0;
    display: flex;
    flex-direction: column;
    color: rgba(255, 255, 255, 0.8);
    position: fixed; /* Make it fixed to the left */
    top: 0;
    left: 0;
    bottom: 0; /* Ensure it spans the full height */
    height: 100vh; /* Full viewport height */
    box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); /* Optional shadow for better visibility */

    .brand {
      padding: 1rem;
      color: white;
      font-size: 1.2rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 1rem;

      svg {
        font-size: 1.5rem;
      }
    }

    .menu {
      flex: 1;

      .menu-section {
        padding: 0.5rem 1rem;
        margin-bottom: 0.5rem;
        font-size: 0.8rem;
        text-transform: uppercase;
        color: rgba(255, 255, 255, 0.4);
      }
    }

    .country-select {
      margin: 1rem;
      padding: 0.5rem;
      color: white;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;

      label {
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
      }

      select {
        width: 100%;
        padding: 0.5rem;
        border-radius: 0.35rem;
        border: 1px solid rgba(255, 255, 255, 0.3);
        background: rgba(255, 255, 255, 0.1);
        color: black;
        font-size: 0.9rem;
        cursor: pointer;

        &:focus {
          outline: none;
          background: rgba(255, 255, 255, 0.2);
        }
      }

      input {
        padding: 0.5rem;
        border-radius: 0.35rem;
        border: 1px solid rgba(255, 255, 255, 0.3);
        background: rgba(255, 255, 255, 0.1);
        color: white;
        font-size: 0.9rem;

        &:focus {
          outline: none;
          background: rgba(255, 255, 255, 0.2);
        }
      }

      button {
        padding: 0.5rem 1rem;
        border-radius: 0.35rem;
        border: none;
        background: #1cc88a;
        color: white;
        font-size: 0.9rem;
        cursor: pointer;

        &:hover {
          background: #17a673;
        }
      }
    }
  }

  .main-content {
    flex: 1;
    margin-left: 240px; /* Add margin to account for the fixed sidebar */
    background: #f8f9fc;
    padding: 1.5rem;
    overflow-y: auto;
  }
`;

const LogoutButton = styled.button`
  margin: 1rem;
  padding: 0.75rem;
  width: calc(100% - 2rem);
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: none;
  border-radius: 0.35rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  svg {
    font-size: 1rem;
  }
`;

const MenuItem = styled.div`
  padding: 0.75rem 1rem;
  margin: 0.25rem 0;
  border-radius: 0.35rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  transition: all 0.3s;
  background-color: ${props => props.active ? 'rgba(255, 255, 255, 0.2)' : 'transparent'};
  font-weight: ${props => props.active ? '600' : '400'};
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
  
  svg {
    font-size: 0.85rem;
  }
`;

const DashboardContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const DashboardHeader = styled.div`
  margin-bottom: 2rem;
  animation: ${fadeIn} 0.5s ease-out;
  
  h1 {
    font-size: 1.75rem;
    color: #2e3a4d;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: #6c757d;
    font-size: 1rem;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
  animation: ${fadeIn} 0.5s ease-out 0.1s forwards;
  opacity: 0;
`;

const StatCard = styled.div`
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.1);
  padding: 1.5rem;
  display: flex;
  align-items: center;
  transition: transform 0.3s, box-shadow 0.3s;
  border-left: 0.25rem solid ${props => props.color};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 0.5rem 1.5rem 0 rgba(58, 59, 69, 0.2);
  }
`;

const StatIcon = styled.div`
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background-color: rgba(78, 115, 223, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  color: ${props => props.color || '#4e73df'};
  font-size: 1.25rem;
`;

const StatContent = styled.div`
  flex: 1;
  
  h3 {
    font-size: 0.9rem;
    color: #6c757d;
    text-transform: uppercase;
    margin-bottom: 0.25rem;
    font-weight: 600;
  }
`;

const StatNumber = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #2e3a4d;
`;

const StatTrend = styled.div`
  font-size: 0.8rem;
  color: ${props => props.trend === 'up' ? '#1cc88a' : '#e74a3b'};
  font-weight: 600;
  margin-top: 0.25rem;
`;

const StatSub = styled.div`
  font-size: 0.8rem;
  color: #858796;
  margin-top: 0.25rem;
`;

const ChartsContainer = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
  animation: ${fadeIn} 0.5s ease-out 0.2s forwards;
  opacity: 0;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const MainChart = styled.div`
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.1);
  padding: 1.5rem;
`;

const SideCard = styled.div`
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.1);
  padding: 1.5rem;
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  
  h3 {
    font-size: 1rem;
    color: #2e3a4d;
    font-weight: 600;
    margin: 0;
  }
  
  span {
    font-size: 0.8rem;
    color: #6c757d;
  }
`;

const RecentBookings = styled.div`
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.1);
  padding: 1.5rem;
  animation: ${fadeIn} 0.5s ease-out 0.3s forwards;
  opacity: 0;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  
  h3 {
    font-size: 1.1rem;
    color: #2e3a4d;
    font-weight: 600;
    margin: 0;
  }
`;

const ViewAll = styled.button`
  background: none;
  border: none;
  color: #4e73df;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  
  &:hover {
    background: rgba(78, 115, 223, 0.1);
  }
`;

const BookingsTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    padding: 0.75rem 1rem;
    text-align: left;
    border-bottom: 1px solid #e3e6f0;
  }
  
  th {
    font-size: 0.75rem;
    text-transform: uppercase;
    color: #6c757d;
    font-weight: 700;
  }
  
  td {
    font-size: 0.9rem;
    color: #2e3a4d;
  }
  
  tr:hover td {
    background-color: #f8f9fc;
  }
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 0.35rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
  vertical-align: baseline;
  
  background-color: ${props => 
    props.status === 'confirmed' ? 'rgba(28, 200, 138, 0.1)' : 'rgba(253, 126, 20, 0.1)'};
  color: ${props => 
    props.status === 'confirmed' ? '#1cc88a' : '#fd7e14'};
`;

const HomeButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.5rem 1rem;
  background: #4e73df;
  color: white;
  border: none;
  border-radius: 0.35rem;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;

  &:hover {
    background: #375a7f;
  }
`;