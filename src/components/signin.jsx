import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import UserService from '../api/user';
import AuthService from '../api/auth';

export default function SignIn() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    cin: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    address: '',
    country: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

  AuthService.isAuthenticated().then((response) => {
    if (response) {
      AuthService.isAdmin().then((isAdmin) => {
        if (isAdmin) {
          navigate("/admin-dashboard");
        } else {
          navigate("/");
        }
      });
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { cin, firstName, lastName, phoneNumber, address, country, email, password } = formData;

    if (!cin || !firstName || !lastName || !phoneNumber || !address || !country || !email || !password) {
      setError('Tous les champs sont obligatoires');
      return;
    }

    // Simulate sign-in logic
    UserService.signIn(formData).then((response) => {
        console.log(formData);
        if (response.status === 200) {
            navigate('/connect');
        } else {
            setError('Erreur de creation, veuillez réessayer');
        }
        }
    )
  };

  return (
    <SignInContainer>
      <SignInCard>
        <SignInHeader>
          <h2>Connexion</h2>
          <p>Connectez-vous à votre compte</p>
        </SignInHeader>

        <SignInForm onSubmit={handleSubmit}>
          <FormRow>
            <FormGroup>
              <InputLabel>CIN</InputLabel>
              <StyledInput
                type="text"
                name="cin"
                value={formData.cin}
                onChange={handleChange}
                placeholder="Enter CIN"
                required
              />
            </FormGroup>
            <FormGroup>
              <InputLabel>First Name</InputLabel>
              <StyledInput
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter First Name"
                required
              />
            </FormGroup>
          </FormRow>
          <FormRow>
            <FormGroup>
              <InputLabel>Last Name</InputLabel>
              <StyledInput
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter Last Name"
                required
              />
            </FormGroup>
            <FormGroup>
              <InputLabel>Phone Number</InputLabel>
              <StyledInput
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Enter Phone Number"
                required
              />
            </FormGroup>
          </FormRow>
          <FormRow>
            <FormGroup>
              <InputLabel>Address</InputLabel>
              <StyledInput
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter Address"
                required
              />
            </FormGroup>
            <FormGroup>
              <InputLabel>Country</InputLabel>
              <StyledInput
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="Enter Country"
                required
              />
            </FormGroup>
          </FormRow>
          <FormRow>
            <FormGroup>
              <InputLabel>Email</InputLabel>
              <StyledInput
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Email"
                required
              />
            </FormGroup>
            <FormGroup>
              <InputLabel>Password</InputLabel>
              <StyledInput
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter Password"
                required
              />
            </FormGroup>
          </FormRow>
          {error && <ErrorText>{error}</ErrorText>}
          <SubmitButton type="submit">Sign In</SubmitButton>
          <HomeButton onClick={() => navigate("/")}>
            Return to Home
          </HomeButton>
        </SignInForm>
      </SignInCard>
    </SignInContainer>
  );
}

// Styles
const SignInContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #006994 0%, #003d66 100%);
  padding: 2rem;
`;

const SignInCard = styled.div`
  background: white;
  border-radius: 1.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 600px; /* Increased from 400px to 600px */
  padding: 2rem;
`;

const SignInHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;

  h2 {
    margin: 0;
    font-size: 1.8rem;
    font-weight: 700;
    color: #003d66;
  }

  p {
    margin: 0.5rem 0 0;
    color: #006994;
    font-size: 1rem;
  }
`;

const SignInForm = styled.form`
  display: flex;
  flex-direction: column;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const InputLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: #003d66;
  font-weight: 600;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid #e0e6ed;
  border-radius: 0.75rem;
  font-size: 1rem;
  background-color: #f8fafc;

  &:focus {
    border-color: #006994;
    box-shadow: 0 0 0 3px rgba(0, 105, 148, 0.2);
    outline: none;
    background-color: white;
  }

  &::placeholder {
    color: #94a3b8;
    opacity: 0.7;
  }
`;

const ErrorText = styled.div`
  color: #ef4444;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  padding: 0.5rem 1rem;
  background-color: #fef2f2;
  border-radius: 0.5rem;
  border-left: 3px solid #ef4444;
`;

const SubmitButton = styled.button`
  padding: 1rem;
  background: linear-gradient(135deg, #006994 0%, #003d66 100%);
  color: white;
  border: none;
  border-radius: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: linear-gradient(135deg, #005a82 0%, #002d4d 100%);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 105, 148, 0.3);
  }
`;

const HomeButton = styled.button`
  margin-top: 1rem;
  width: 100%;
  padding: 1rem;
  background: #adb5bd;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: #6c757d;
  }
`;
