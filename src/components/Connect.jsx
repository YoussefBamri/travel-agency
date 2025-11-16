import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import { useNavigate,useLocation } from "react-router-dom";
import { FaSignInAlt, FaSignOutAlt, FaPlus, FaEdit, FaTrash, FaLock } from "react-icons/fa";

import AuthService from "../api/auth";

export default function Connect({ onLoginChange }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const location = useLocation();
  const state = location.state;

  React.useEffect(() => {
    if (state && state.error) {
      alert(state.error); // Display the error message if present
    }
  }, [state]);

  const handleLogin = (e) => {
    e.preventDefault();
    AuthService.login(username, password)
      .then((response) => {
        if (response) {
          if (onLoginChange) onLoginChange(true);
          navigate(-1); // Navigate to the previous page in history
        } else {
          alert("Invalid credentials");
        }
      })
      .catch((error) => {
        console.error("Login error:", error);
        alert("Login failed. Please try again.");
      });
  };

  const handleLogout = () => {
    AuthService.logout();
    setIsLoggedIn(false);
    if (onLoginChange) onLoginChange(false);
    setUsername("");
    setPassword("");
  };

  const handleAdd = () => {
    navigate("/add-item");
  };

  const handleEdit = (index) => {
    const updatedItem = prompt("Edit item:", data[index]);
    if (updatedItem) {
      const updatedData = [...data];
      updatedData[index] = updatedItem;
      setData(updatedData);
    }
  };

  const handleDelete = (index) => {
    const updatedData = data.filter((_, i) => i !== index);
    setData(updatedData);
  };

  const handleBack = () => {
    navigate("/");
  };

  return (
    <Container>
      {!isLoggedIn ? (
        <LoginContainer>
          <BackButton onClick={handleBack}>
            ←
          </BackButton>
          <LoginForm onSubmit={handleLogin}>
            <Logo>
              <FaLock size={40} />
              <h1>Login Portal</h1>
            </Logo>
            {state && state.error && (
              <ErrorMessage>{state.error}</ErrorMessage>
            )}
            <FormGroup>
              <label>Username</label>
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
              />
            </FormGroup>
            <FormGroup>
              <label>Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </FormGroup>
            <LoginButton type="submit">
              <FaSignInAlt /> Login
            </LoginButton>
            <SignInLink onClick={() => navigate("/signin")}>
              Don't have an account? Sign In
            </SignInLink>
          </LoginForm>
          <BackgroundOverlay />
        </LoginContainer>
      ) : (
        <Dashboard>
          <DashboardHeader>
            <h1>Voyage International Admin</h1>
            <LogoutButton onClick={handleLogout}>
              <FaSignOutAlt /> Logout
            </LogoutButton>
          </DashboardHeader>
          
          <DashboardContent>
            <Section>
              <SectionTitle>Reservation Management</SectionTitle>
              <ActionButton onClick={handleAdd}>
                <FaPlus /> Add New Reservation
              </ActionButton>
              
              <ReservationsList>
                {data.map((item, index) => (
                  <ReservationItem key={index}>
                    <ReservationInfo>{item}</ReservationInfo>
                    <ActionGroup>
                      <EditButton onClick={() => handleEdit(index)}>
                        <FaEdit /> Edit
                      </EditButton>
                      <DeleteButton onClick={() => handleDelete(index)}>
                        <FaTrash /> Delete
                      </DeleteButton>
                    </ActionGroup>
                  </ReservationItem>
                ))}
              </ReservationsList>
            </Section>
          </DashboardContent>
        </Dashboard>
      )}
    </Container>
  );
}

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const gradient = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  font-family: 'Montserrat', sans-serif;
`;

const LoginContainer = styled.div`
  display: flex;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
`;

const BackgroundOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80') no-repeat center center;
  background-size: cover;
  z-index: -1;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(0, 71, 171, 0.85) 0%, rgba(0, 119, 182, 0.85) 100%);
  }
`;

const LoginForm = styled.form`
  width: 100%;
  max-width: 500px;
  padding: 3rem;
  background: white;
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  justify-content: center;
  z-index: 1;
  animation: ${fadeIn} 0.6s ease-out;

  @media (max-width: 768px) {
    max-width: 100%;
    padding: 2rem;
  }
`;

const Logo = styled.div`
  text-align: center;
  margin-bottom: 2.5rem;
  
  svg {
    color: #0077b6;
    margin-bottom: 1rem;
  }
  
  h1 {
    font-size: 2rem;
    color: #023e8a;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: #666;
    font-size: 0.9rem;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    color: #023e8a;
    font-weight: 500;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid #ddd;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.3s;
  
  &:focus {
    border-color: #0077b6;
    box-shadow: 0 0 0 3px rgba(0, 119, 182, 0.2);
    outline: none;
  }
`;

const LoginButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #0077b6 0%, #023e8a 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover {
    background: linear-gradient(135deg, #023e8a 0%, #0077b6 100%);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 119, 182, 0.3);
  }
`;

const BackButton = styled.button`
  position: absolute;
  top: 1rem;
  left: 1rem;
  width: 3rem;
  height: 3rem;
  background: #adb5bd;
  color: white;
  border: none;
  border-radius: 50%;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;

  &:hover {
    background: #6c757d;
  }
`;

const Dashboard = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
`;

const DashboardHeader = styled.header`
  background: linear-gradient(135deg, #023e8a 0%, #0077b6 100%);
  color: white;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  
  h1 {
    font-size: 1.5rem;
    margin: 0;
  }
`;

const LogoutButton = styled.button`
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 0.5rem;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

const DashboardContent = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Section = styled.section`
  background: white;
  border-radius: 0.8rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  padding: 2rem;
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  color: #023e8a;
  margin-top: 0;
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ActionButton = styled.button`
  padding: 0.7rem 1.2rem;
  background: linear-gradient(135deg, #48cae4 0%, #0096c7 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  
  &:hover {
    background: linear-gradient(135deg, #0096c7 0%, #48cae4 100%);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(72, 202, 228, 0.3);
  }
`;

const ReservationsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const ReservationItem = styled.li`
  background: #f8f9fa;
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s;
  
  &:hover {
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

const ReservationInfo = styled.div`
  flex: 1;
  color: #333;
`;

const ActionGroup = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const EditButton = styled.button`
  padding: 0.5rem 1rem;
  background: #ffd166;
  color: #333;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  
  &:hover {
    background: #ffb703;
  }
`;

const DeleteButton = styled.button`
  padding: 0.5rem 1rem;
  background: #ef476f;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  
  &:hover {
    background: #d90429;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;

  button {
    flex: 1;
    margin: 0 0.5rem;
  }
`;

const ErrorMessage = styled.div`
  color: #d90429;
  background: #ffe5e5;
  padding: 0.8rem;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
  text-align: center;
  font-size: 0.9rem;
`;

const SignInLink = styled.div`
  margin-top: 1rem;
  text-align: center;
  color: #0077b6;
  font-size: 0.9rem;
  cursor: pointer;
  text-decoration: underline;

  &:hover {
    color: #023e8a;
  }
`;