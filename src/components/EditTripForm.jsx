import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import GetImage from '../api/getImage';
import AuthService from '../api/auth';
import TripService from '../api/Trips';
import AdminService from '../api/admin';

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

export default function EditTripForm({ onEdit }) { 
  const navigate = useNavigate();
  const location = useLocation();
  const [trip, setTrip] = useState({
    id: null,
    name: '',
    price: '',
    description: '',
    image: "null",
    destination: { id: '', name: '' },
    departDate: '',
    returnDate: '',
    maxCapacity: '',
    hotel: {id:''},
    isDiscounted: false,
    discount: ''
  });

  const [countrys, setCountries] = useState([]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await TripService.getCountries();
        if (response) {
          setCountries(response);
        } else {
          console.error('Failed to fetch countries data');
        }
      } catch (error) {
        console.error('Error fetching countries:', error);
      }
    };

    fetchCountries();
  }, []);

  useEffect(() => {
    AuthService.isAdmin()
      .then((response) => {
        if (!response) {
          navigate('/connect');
        }
      })
      .catch((error) => {
        console.error('Error checking admin status:', error);
      });
  }, [navigate]);

  useEffect(() => {
    if (location.state && location.state.trip) {
      console.log(location.state.trip);
      setTrip({
        ...location.state.trip,
        isDiscounted: location.state.trip.discounted || false,
      });
    }
  }, [location.state]);

  const [error, setError] = useState('');
  const [validForm, setValidForm] = useState(true);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'name') {
      const selectedCountry = JSON.parse(value);
      setTrip({ ...trip, destination: { id: selectedCountry.id, name: selectedCountry.name } });
    } else if (name === 'hotel') {
      setTrip({ ...trip, hotel: { id: value } });
    } else if (name === 'isDiscounted') {
      const isChecked = checked;
      setTrip({ ...trip, isDiscounted: isChecked, discounted: isChecked });
    } else {
      setTrip({ ...trip, [name]: type === 'checkbox' ? checked : value });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imagePreview = document.querySelector(`.image-preview img`);
      if (imagePreview) {
        imagePreview.style.filter = 'blur(5px)';
        imagePreview.style.opacity = '0.6';
        imagePreview.title = 'This image will be replaced';
      }
    }
  };

  const validateForm = () => {
    const { destination, price, departDate, returnDate, maxCapacity } = trip;
    if (!destination.name || !price || !departDate || !returnDate || !maxCapacity) {
      setValidForm(false);
      setError('All fields are required.');
      return false;
    }
    
    setValidForm(true);
    setError('');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const file = e.target.file.files[0];
      console.log('Submitting trip data:', trip);

      trip.discounted = trip.isDiscounted;
      
      AdminService.updateTrip(trip,file).then((response) => {
        if (response.status === 200) {
          console.log('Trip updated successfully:', response.data);
          alert('Trip updated successfully!');
          navigate('/admin-dashboard');
        } else if (response.status === 403) {
          AuthService.logout();
          navigate('/connect');
        } else if (response.status === 400) {
          response.text().then((text) => {
            console.error('Error:', text);
            setError('Failed to update trip: ' + text);
          });
        } else {
          setError('Failed to update trip. Please try again.');
        }
      });
    }
  };

  return (
    <FormContainer>
      <BackgroundOverlay />
      <FormCard>
        <FormHeader>
          <h2>Edit Trip</h2>
          <p>Update the trip details below</p>
        </FormHeader>
        
        <StyledForm onSubmit={handleSubmit}>
          <SectionTitle>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            Destination Information
          </SectionTitle>
          
          <FormRow>
            <FormGroup>
              <InputLabel>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                Trip Destination
              </InputLabel>
              <StyledSelect 
                name="name" 
                value={JSON.stringify(trip.destination)} 
                onChange={handleChange} 
                required
              >
                <option value="">Select a destination</option>
                {countrys.map((country) => (
                  <option key={country.id} value={JSON.stringify(country)}>
                    {country.name}
                  </option>
                ))}
              </StyledSelect>
            </FormGroup>
            
            <FormGroup>
              <InputLabel>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
                Cost
              </InputLabel>
              <StyledInput
                type="text"
                name="price"
                value={trip.price}
                onChange={handleChange}
                required
                placeholder="Enter trip price (e.g., $500)"
              />
            </FormGroup>
          </FormRow>
          
          <FormGroup>
            <InputLabel>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"></path>
                <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"></path>
              </svg>
              Description
            </InputLabel>
            <StyledTextarea
              name="description"
              value={trip.description || ''}
              onChange={handleChange}
              rows="3"
              placeholder="Describe the trip"
            />
          </FormGroup>
          
          <SectionTitle>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            Schedule Information
          </SectionTitle>
          
          <FormRow>
            <FormGroup>
              <InputLabel>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 22h14"></path>
                  <path d="M5 2h14"></path>
                  <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"></path>
                  <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"></path>
                </svg>
                Departure Date
              </InputLabel>
              <StyledInput
                type="datetime-local"
                name="departDate"
                value={trip.departDate ? new Date(trip.departDate).toISOString().slice(0, 16) : ''}
                onChange={handleChange}
                required
              />
            </FormGroup>
            
            <FormGroup>
              <InputLabel>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 22h14"></path>
                  <path d="M5 2h14"></path>
                  <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"></path>
                  <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"></path>
                </svg>
                Return Date
              </InputLabel>
              <StyledInput
                type="datetime-local"
                name="returnDate"
                value={trip.returnDate ? new Date(trip.returnDate).toISOString().slice(0, 16) : ''}
                onChange={handleChange}
                required
              />
            </FormGroup>
          </FormRow>
          
          <SectionTitle>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            Capacity & Accommodation
          </SectionTitle>
          
          <FormRow>
            <FormGroup>
              <InputLabel>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                </svg>
                Max Capacity
              </InputLabel>
              <StyledInput
                type="number"
                name="maxCapacity"
                value={trip.maxCapacity}
                onChange={handleChange}
                required
                placeholder="Enter max capacity"
              />
            </FormGroup>
            
            <FormGroup>
              <InputLabel>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                  <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                  <line x1="6" y1="1" x2="6" y2="4"></line>
                  <line x1="10" y1="1" x2="10" y2="4"></line>
                  <line x1="14" y1="1" x2="14" y2="4"></line>
                </svg>
                Hotel ID
              </InputLabel>
              <StyledInput
                type="text"
                name="hotel"
                value={trip.hotel.id}
                onChange={handleChange}
                placeholder="Enter hotel id"
              />
            </FormGroup>
          </FormRow>
          
          <SectionTitle>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v4"></path>
              <path d="m16 6 3-3"></path>
              <path d="M18 9l3 3"></path>
              <path d="M12 20v-2"></path>
              <path d="m16 18 3 3"></path>
              <path d="m6 18-3 3"></path>
              <path d="M6 6 3 3"></path>
              <path d="M18 6l3-3"></path>
              <path d="M12 8a4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0-4-4Z"></path>
            </svg>
            Pricing Options
          </SectionTitle>
          
          <FormRow>
            <FormGroup>
              <InputLabel>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m18 16 4-4-4-4"></path>
                  <path d="m6 8-4 4 4 4"></path>
                  <path d="m14.5 4-5 16"></path>
                </svg>
                Discounted
              </InputLabel>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  name="isDiscounted"
                  checked={trip.isDiscounted}
                  onChange={handleChange}
                  style={{ width: 'auto' }}
                />
                <span>Apply discount</span>
              </div>
            </FormGroup>
            
            {trip.isDiscounted && (
              <FormGroup>
                <InputLabel>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v4"></path>
                    <path d="m16 6 3-3"></path>
                    <path d="M18 9l3 3"></path>
                    <path d="M12 20v-2"></path>
                    <path d="m16 18 3 3"></path>
                    <path d="m6 18-3 3"></path>
                    <path d="M6 6 3 3"></path>
                    <path d="M18 6l3-3"></path>
                    <path d="M12 8a4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0-4-4Z"></path>
                  </svg>
                  Discount (%)
                </InputLabel>
                <StyledInput
                  type="number"
                  name="discount"
                  value={trip.discount}
                  onChange={handleChange}
                  placeholder="Enter discount percentage"
                />
              </FormGroup>
            )}
          </FormRow>
          
          <SectionTitle>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <circle cx="8.5" cy="8.5" r="1.5"></circle>
              <polyline points="21 15 16 10 5 21"></polyline>
            </svg>
            Trip Image
          </SectionTitle>
          
          <ImageUploadContainer>
            <ImageUploadLabel>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"></path>
                <line x1="16" y1="5" x2="22" y2="5"></line>
                <line x1="19" y1="2" x2="19" y2="8"></line>
                <circle cx="9" cy="9" r="2"></circle>
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
              </svg>
              Upload New Image
              <input
                name='file'
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />
            </ImageUploadLabel>
            
            <ImagePreviewContainer className="image-preview">
              <GetImage imageName={trip.image} />
            </ImagePreviewContainer>
          </ImageUploadContainer>

          {error && (
            <ErrorText>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              {error}
            </ErrorText>
          )}

          <ButtonGroup>
            <BackButton type="button" onClick={() => navigate('/admin-dashboard')}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5"></path>
                <path d="m12 19-7-7 7-7"></path>
              </svg>
              Go Back
            </BackButton>
            <SubmitButton type="submit" disabled={!validForm}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                <polyline points="17 21 17 13 7 13 7 21"></polyline>
                <polyline points="7 3 7 8 15 8"></polyline>
              </svg>
              Update Trip
            </SubmitButton>
          </ButtonGroup>
        </StyledForm>
      </FormCard>
    </FormContainer>
  );
}

// Styles
const FormContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  position: relative;
  animation: ${fadeIn} 0.6s ease-out;
`;

const BackgroundOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80') no-repeat center center;
  background-size: cover;
  z-index: -1;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(0, 105, 148, 0.85) 0%, rgba(0, 53, 89, 0.85) 100%);
  }
`;

const FormCard = styled.div`
  background: white;
  border-radius: 1.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 900px;
  overflow: hidden;
`;

const FormHeader = styled.div`
  background: linear-gradient(135deg, #006994 0%, #003d66 100%);
  color: white;
  padding: 1.5rem 2rem;
  text-align: center;

  h2 {
    margin: 0;
    font-size: 1.8rem;
    font-weight: 700;
  }

  p {
    margin: 0.5rem 0 0;
    opacity: 0.9;
    font-size: 1rem;
  }
`;

const StyledForm = styled.form`
  padding: 2rem;
`;

const SectionTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #006994;
  margin: 1.5rem 0 1rem;
  font-size: 1.2rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #f0f4f8;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const InputLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  color: #003d66;
  font-weight: 600;
  font-size: 0.95rem;

  svg {
    font-size: 1rem;
    color: #006994;
  }
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid #e0e6ed;
  border-radius: 0.75rem;
  font-size: 1rem;
  transition: all 0.3s;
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

const StyledTextarea = styled.textarea`
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid #e0e6ed;
  border-radius: 0.75rem;
  font-size: 1rem;
  transition: all 0.3s;
  background-color: #f8fafc;
  resize: vertical;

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

const StyledSelect = styled.select`
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid #e0e6ed;
  border-radius: 0.75rem;
  font-size: 1rem;
  transition: all 0.3s;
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

const ImageUploadContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: #f8fafc;
  padding: 1.5rem;
  border-radius: 0.75rem;
  border: 2px dashed #e2e8f0;
  transition: all 0.3s;

  &:hover {
    border-color: #006994;
    background-color: #f1f5f9;
  }
`;

const ImageUploadLabel = styled.label`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #006994 0%, #003d66 100%);
  color: white;
  border: none;
  border-radius: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: translateY(0);
  }
`;

const ImagePreviewContainer = styled.div`
  border-radius: 0.75rem;
  overflow: hidden;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 0.75rem;
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);
    pointer-events: none;
  }

  img {
    width: 100%;
    height: auto;
    object-fit: cover;
    display: block;
    transition: all 0.3s;
  }
`;

const ErrorText = styled.div`
  color: #ef4444;
  font-size: 0.9rem;
  margin: -0.5rem 0 1rem;
  padding: 0.5rem 1rem;
  background-color: #fef2f2;
  border-radius: 0.5rem;
  border-left: 3px solid #ef4444;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;

  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

const SubmitButton = styled.button`
  flex: 1;
  padding: 1rem;
  background: linear-gradient(135deg, #006994 0%, #003d66 100%);
  color: white;
  border: none;
  border-radius: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    background: linear-gradient(135deg, #005a82 0%, #002d4d 100%);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 105, 148, 0.3);
  }

  &:disabled {
    background: #cbd5e1;
    transform: none;
    box-shadow: none;
    cursor: not-allowed;
  }
`;

const BackButton = styled.button`
  flex: 1;
  padding: 1rem;
  background: white;
  color: #006994;
  border: 1px solid #e0e6ed;
  border-radius: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    background: #f1f5f9;
    border-color: #cbd5e1;
    transform: translateY(-2px);
  }
`;