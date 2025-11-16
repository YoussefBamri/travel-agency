import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { 
  FaPlane, 
  FaCalendarAlt,
  FaMoneyBillWave,
  FaInfoCircle,
  FaSave,
  FaArrowLeft,
  FaHotel,
  FaMapMarkerAlt
} from 'react-icons/fa';
import AuthService from '../api/auth';
import TripService from '../api/Trips';
import AdminService from '../api/admin';

export default function AddTripForm() {
  const navigate = useNavigate();
  const [trip, setTrip] = useState({
    price: '',
    description: '',
    image: null,
    destination: { id: '', name: '' },
    departDate: '',
    returnDate: '',
    maxCapacity: '',
    hotel: { id: '' },
    isDiscounted: false,
    discount: ''
  });

  const [countrys, setCountries] = useState([]);
  const [error, setError] = useState('');
  const [validForm, setValidForm] = useState(true);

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
      setTrip({ ...trip, image: file });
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
        trip.discounted = trip.isDiscounted;

      AdminService.addTrip(trip, trip.image).then((response) => {
        if (response.status === 200) {
          alert('Trip added successfully!');
          navigate('/admin-dashboard');
        } else if (response.status === 403) {
          AuthService.logout();
          navigate('/connect');
        } else if (response.status === 400) {
          response.text().then((text) => {
            console.error('Error:', text);
            setError('Failed to add trip: ' + text);
          });
        } else {
          setError('Failed to add trip. Please try again.');
        }
      });
    }
  };

  return (
    <FormContainer>
      <BackgroundOverlay />
      <FormCard>
        <FormHeader>
          <h2>Add Trip</h2>
          <p>Fill in the information to add a new trip</p>
        </FormHeader>

        <StyledForm onSubmit={handleSubmit}>
          <SectionTitle>
            <FaPlane /> Trip Information
          </SectionTitle>
          
          <FormGroup>
            <InputLabel>
              <FaMapMarkerAlt /> Destination
            </InputLabel>
            <StyledSelect name="name" onChange={handleChange} required>
              <option value="">Select a destination</option>
              {countrys.map((country) => (
                <option key={country.id} value={JSON.stringify(country)}>
                  {country.name}
                </option>
              ))}
            </StyledSelect>
          </FormGroup>

          <FormRow>
            <FormGroup>
              <InputLabel>
                <FaMoneyBillWave /> Price
              </InputLabel>
              <StyledInput
                type="text"
                name="price"
                value={trip.price}
                onChange={handleChange}
                required
                placeholder="Enter trip price"
              />
            </FormGroup>

            <FormGroup>
              <InputLabel>
                <FaHotel /> Hotel ID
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

          <FormRow>
            <FormGroup>
              <InputLabel>
                <FaCalendarAlt /> Departure Date
              </InputLabel>
              <StyledInput
                type="datetime-local"
                name="departDate"
                value={trip.departDate}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <InputLabel>
                <FaCalendarAlt /> Return Date
              </InputLabel>
              <StyledInput
                type="datetime-local"
                name="returnDate"
                value={trip.returnDate}
                onChange={handleChange}
                required
              />
            </FormGroup>
          </FormRow>

          <FormGroup>
            <InputLabel>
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

          <SectionTitle>
            <FaInfoCircle /> Additional Information
          </SectionTitle>
          
          <FormGroup>
            <InputLabel>
              <FaInfoCircle /> Description
            </InputLabel>
            <StyledTextarea
              name="description"
              value={trip.description || ''}
              onChange={handleChange}
              rows="5"
              placeholder="Describe the trip..."
            />
          </FormGroup>

          <FormRow>
            <FormGroup>
              <InputLabel>
                Discounted
              </InputLabel>
              <CheckboxContainer>
                <HiddenCheckbox 
                  type="checkbox"
                  name="isDiscounted"
                  checked={trip.isDiscounted}
                  onChange={handleChange}
                />
                <StyledCheckbox checked={trip.isDiscounted}>
                  <Icon viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </Icon>
                </StyledCheckbox>
              </CheckboxContainer>
            </FormGroup>

            {trip.isDiscounted && (
              <FormGroup>
                <InputLabel>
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
            <FaSave /> Image
          </SectionTitle>
          
          <FormGroup>
            <InputLabel>
              <FaSave /> Add Trip Image
            </InputLabel>
            <ImageUploadContainer>
              <ImageUploadLabel>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: "none" }}
                />
                Select Image
              </ImageUploadLabel>
            </ImageUploadContainer>
          </FormGroup>

          {error && <ErrorText>{error}</ErrorText>}

          <ButtonGroup>
            <SubmitButton type="submit" disabled={!validForm}>
              <FaSave /> Add Trip
            </SubmitButton>
            <BackButton type="button" onClick={() => navigate('/admin-dashboard')}>
              <FaArrowLeft /> Back to Dashboard
            </BackButton>
          </ButtonGroup>
        </StyledForm>
      </FormCard>
    </FormContainer>
  );
}

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Styles
const FormContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  position: relative;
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
  animation: ${fadeIn} 0.6s ease-out;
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

const ErrorText = styled.div`
  color: #ef4444;
  font-size: 0.9rem;
  margin: -0.5rem 0 1rem;
  padding: 0.5rem 1rem;
  background-color: #fef2f2;
  border-radius: 0.5rem;
  border-left: 3px solid #ef4444;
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

const CheckboxContainer = styled.div`
  display: inline-block;
  vertical-align: middle;
`;

const Icon = styled.svg`
  fill: none;
  stroke: white;
  stroke-width: 2px;
`;

const HiddenCheckbox = styled.input.attrs({ type: 'checkbox' })`
  border: 0;
  clip: rect(0 0 0 0);
  clippath: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`;

const StyledCheckbox = styled.div`
  display: inline-block;
  width: 20px;
  height: 20px;
  background: ${props => props.checked ? '#006994' : '#f8fafc'};
  border-radius: 4px;
  border: 1px solid ${props => props.checked ? '#006994' : '#e0e6ed'};
  transition: all 150ms;

  ${Icon} {
    visibility: ${props => props.checked ? 'visible' : 'hidden'}
  }

  &:hover {
    border-color: #006994;
  }
`;

const ImagePreview = styled.div`
  margin-top: 1rem;
  max-width: 100%;
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  
  img {
    width: 100%;
    height: auto;
    object-fit: cover;
    display: block;
  }
`;