import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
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

  const [countries, setCountries] = useState([]);
  const [error, setError] = useState('');
  const [validForm, setValidForm] = useState(true);
  const [imagePreview, setImagePreview] = useState(null);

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
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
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
            setError('Failed to add trip: ' + text);
          });
        } else {
          setError('Failed to add trip. Please try again.');
        }
      });
    }
  };

  return (
    <PageContainer>
      <FormContainer>
        <FormHeader>
          <h2>Create New Trip</h2>
          <p>Fill in the details to add a new travel package</p>
        </FormHeader>
        
        <FormBody onSubmit={handleSubmit}>
          <FormRow>
            <FormGroup>
              <Label>Destination</Label>
              <Select name="name" onChange={handleChange} required>
                <option value="">Select a destination</option>
                {countries.map((country) => (
                  <option key={country.id} value={JSON.stringify(country)}>
                    {country.name}
                  </option>
                ))}
              </Select>
            </FormGroup>
            
            <FormGroup>
              <Label>Price</Label>
              <Input
                type="number"
                name="price"
                value={trip.price}
                onChange={handleChange}
                required
                placeholder="Enter price"
              />
            </FormGroup>
          </FormRow>

          <FormGroup>
            <Label>Description</Label>
            <TextArea
              name="description"
              value={trip.description || ''}
              onChange={handleChange}
              rows="4"
              placeholder="Describe the trip experience..."
            />
          </FormGroup>

          <FormRow>
            <FormGroup>
              <Label>Departure Date</Label>
              <Input
                type="datetime-local"
                name="departDate"
                value={trip.departDate}
                onChange={handleChange}
                required
              />
            </FormGroup>
            
            <FormGroup>
              <Label>Return Date</Label>
              <Input
                type="datetime-local"
                name="returnDate"
                value={trip.returnDate}
                onChange={handleChange}
                required
              />
            </FormGroup>
          </FormRow>

          <FormRow>
            <FormGroup>
              <Label>Max Capacity</Label>
              <Input
                type="number"
                name="maxCapacity"
                value={trip.maxCapacity}
                onChange={handleChange}
                required
                placeholder="Enter max capacity"
              />
            </FormGroup>
            
            <FormGroup>
              <Label>Hotel ID</Label>
              <Input
                type="text"
                name="hotel"
                value={trip.hotel.id}
                onChange={handleChange}
                placeholder="Enter hotel ID"
              />
            </FormGroup>
          </FormRow>

          <FormGroup>
            <CheckboxContainer>
              <CheckboxInput
                type="checkbox"
                name="isDiscounted"
                checked={trip.isDiscounted}
                onChange={handleChange}
                id="discountCheckbox"
              />
              <CheckboxLabel htmlFor="discountCheckbox">Discounted Trip</CheckboxLabel>
            </CheckboxContainer>
          </FormGroup>

          {trip.isDiscounted && (
            <FormGroup>
              <Label>Discount Percentage</Label>
              <Input
                type="number"
                name="discount"
                value={trip.discount}
                onChange={handleChange}
                placeholder="Enter discount %"
                min="1"
                max="100"
              />
            </FormGroup>
          )}

          <FormGroup>
            <Label>Upload Image</Label>
            <FileInputContainer>
              <FileInputLabel>
                Choose File
                <HiddenFileInput
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </FileInputLabel>
              <FileName>{trip.image ? trip.image.name : 'No file chosen'}</FileName>
            </FileInputContainer>
            {imagePreview && (
              <ImagePreview>
                <img src={imagePreview} alt="Preview" />
              </ImagePreview>
            )}
          </FormGroup>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <ButtonGroup>
            <SubmitButton type="submit" disabled={!validForm}>
              Create Trip
            </SubmitButton>
            <CancelButton type="button" onClick={() => navigate('/admin-dashboard')}>
              Cancel
            </CancelButton>
          </ButtonGroup>
        </FormBody>
      </FormContainer>
    </PageContainer>
  );
}

// Styled Components
const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
                    url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80');
  background-size: cover;
  background-position: center;
  padding: 2rem;
`;

const FormContainer = styled.div`
  width: 100%;
  max-width: 800px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  overflow: hidden;
`;

const FormHeader = styled.div`
  padding: 2rem;
  background: linear-gradient(135deg, #4361ee 0%, #3a0ca3 100%);
  color: white;
  text-align: center;
  
  h2 {
    margin: 0;
    font-size: 2rem;
    font-weight: 700;
  }
  
  p {
    margin: 0.5rem 0 0;
    opacity: 0.9;
    font-size: 1rem;
  }
`;

const FormBody = styled.form`
  padding: 2rem;
`;

const FormRow = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const FormGroup = styled.div`
  flex: 1;
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
  font-size: 0.95rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s;
  background-color: #f8f9fa;
  
  &:focus {
    outline: none;
    border-color: #4361ee;
    box-shadow: 0 0 0 2px rgba(67, 97, 238, 0.2);
    background-color: white;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s;
  background-color: #f8f9fa;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1em;
  
  &:focus {
    outline: none;
    border-color: #4361ee;
    box-shadow: 0 0 0 2px rgba(67, 97, 238, 0.2);
    background-color: white;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s;
  min-height: 100px;
  resize: vertical;
  background-color: #f8f9fa;
  
  &:focus {
    outline: none;
    border-color: #4361ee;
    box-shadow: 0 0 0 2px rgba(67, 97, 238, 0.2);
    background-color: white;
  }
`;

const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
`;

const CheckboxInput = styled.input`
  margin-right: 0.75rem;
  width: 1.25rem;
  height: 1.25rem;
  accent-color: #4361ee;
`;

const CheckboxLabel = styled.label`
  font-weight: 500;
  color: #333;
  cursor: pointer;
`;

const FileInputContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const FileInputLabel = styled.label`
  padding: 0.75rem 1.5rem;
  background-color: #4361ee;
  color: white;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background-color: #3a0ca3;
  }
`;

const HiddenFileInput = styled.input`
  display: none;
`;

const FileName = styled.span`
  font-size: 0.9rem;
  color: #666;
`;

const ImagePreview = styled.div`
  margin-top: 1rem;
  max-width: 300px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #ddd;
  
  img {
    width: 100%;
    height: auto;
    display: block;
  }
`;

const ErrorMessage = styled.div`
  padding: 1rem;
  background-color: #fee2e2;
  color: #dc2626;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const SubmitButton = styled.button`
  flex: 1;
  padding: 1rem;
  background: linear-gradient(135deg, #4361ee 0%, #3a0ca3 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(67, 97, 238, 0.3);
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const CancelButton = styled.button`
  flex: 1;
  padding: 1rem;
  background: white;
  color: #333;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background: #f8f9fa;
    border-color: #bbb;
  }
`;