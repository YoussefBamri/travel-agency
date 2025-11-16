import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  FaHotel, 
  FaStar, 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope, 
  FaGlobe,
  FaBed,
  FaClock,
  FaMoneyBillWave,
  FaInfoCircle,
  FaSwimmingPool,
  FaWifi,
  FaSave,
  FaArrowLeft
} from 'react-icons/fa';
import GetImage from '../api/getImage';
import TripService from '../api/Trips';
import AdminService from '../api/admin';

export default function EditHotelForm({ onEdit }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [hotel, setHotel] = useState({
    name: '',
    location: '',
    starRating: '',
    chamberCount: '',
    country: '',
    city: '',
    phoneNumber: '',
    pricePerNight: '',
    image: null,
    description: ''
  });

  useEffect(() => {
    if (location.state && location.state.hotel) {
      console.log(location.state.hotel);
      setHotel(location.state.hotel);
    }
  }, [location.state]);

  const [error, setError] = useState('');
  const [validForm, setValidForm] = useState(true);

  const [countries, setCountries] = useState([]);
  useEffect(() => {
    const fetchCountries = async () => {
      const res = await TripService.getCountries();
      if (res) {
        setCountries(res);
      } else {
        console.error('Failed to fetch countries data');
      }
    };
    fetchCountries();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'country') {
      const selectedCountry = JSON.parse(value);
      setHotel({ ...hotel, country: selectedCountry });
    } else {
      setHotel({ ...hotel, [name]: value });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
        
        // Add blur effect to the old image preview
        const imagePreview = document.querySelector(`.form-group img`);
        if (imagePreview) {
          imagePreview.style.filter = 'blur(5px)';
          imagePreview.style.opacity = '0.6';
          imagePreview.title = 'This image will be replaced';
        }

    }
    
  };

  const validateForm = () => {
    const { name, location, starRating, pricePerNight } = hotel;
    if (!name || !location || !starRating || !pricePerNight) {
      setValidForm(false);
      setError('Tous les champs sont obligatoires');
      return false;
    }
    if (parseInt(starRating) < 1 || parseInt(starRating) > 5) {
      setValidForm(false);
      setError('La classification doit être comprise entre 1 et 5');
      return false;
    }
    if (parseFloat(pricePerNight) <= 0) {
      setValidForm(false);
      setError('Le prix doit être supérieur à zéro');
      return false;
    }
    setValidForm(true);
    setError('');
    return true;
  };

  const fileInputRef = useRef(null); // Add a ref for the file input

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Submitting form with data:', hotel);
    if (validateForm()) {
      const file = fileInputRef.current?.files[0]; // Use the ref to access the file input

      AdminService.updateHotel(hotel, file).then((res) => {
        if (res.status === 200) {
          alert('Hotel updated successfully');
          onEdit(res);
          navigate('/admin-dashboard');
        } else if (res.status === 400) {
          res.text().then((text) => {
            console.error('Error:', text);
            setError('Erreur lors de la mise à jour de l\'hôtel: ' + text);
          });
        } else {
          setError('Erreur lors de la mise à jour de l\'hôtel');
        }
      });
    }
  };

  return (
    <FormContainer>
      <BackgroundOverlay />
      <FormCard>
        <FormHeader>
          <h2>Modifier l'Hôtel</h2>
          <p>Mettez à jour les informations de l'établissement</p>
        </FormHeader>

        <StyledForm onSubmit={handleSubmit}>
          <SectionTitle>
            <FaHotel /> Informations Générales
          </SectionTitle>
          
          <FormRow>
            <FormGroup>
              <InputLabel>
                <FaHotel /> Nom de l'hôtel
              </InputLabel>
              <StyledInput
                type="text"
                name="name"
                value={hotel.name}
                onChange={handleChange}
                required
                placeholder="Hôtel Luxe International"
              />
            </FormGroup>

            <FormGroup>
              <InputLabel>
                <FaMapMarkerAlt /> Localisation
              </InputLabel>
              <StyledInput
                type="text"
                name="location"
                value={hotel.location}
                onChange={handleChange}
                required
                placeholder="Ex: Centre-ville, Proche de la plage"
              />
            </FormGroup>
          </FormRow>

          <FormGroup>
            <InputLabel>
              <FaMapMarkerAlt /> Pays
            </InputLabel>
            <StyledSelect
              name="country"
              onChange={handleChange}
              required
            >
              <option value="">Sélectionner un pays</option>
              {countries.map((country) => (
                <option key={country.id} value={JSON.stringify(country)} selected={hotel.country.id === country.id}>
                  {country.name}
                </option>
              ))}
            </StyledSelect>
          </FormGroup>

          <FormGroup>
            <InputLabel>
              <FaMapMarkerAlt /> Ville
            </InputLabel>
            <StyledInput
              type="text"
              name="city"
              value={hotel.city}
              onChange={handleChange}
              required
              placeholder="Paris"
            />
          </FormGroup>

          <FormRow>
            <FormGroup>
              <InputLabel>
                <FaMoneyBillWave /> Prix/Nuit (€)
              </InputLabel>
              <StyledInput
                type="number"
                name="pricePerNight"
                value={hotel.pricePerNight}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
              />
            </FormGroup>

            <FormGroup>
              <InputLabel>
                <FaStar /> Classification (1-5)
              </InputLabel>
              <StyledInput
                type="number"
                name="starRating"
                value={hotel.starRating}
                onChange={handleChange}
                min="1"
                max="5"
                required
              />
            </FormGroup>
          </FormRow>

          <SectionTitle>
            <FaPhone /> Contact
          </SectionTitle>
          
          <FormGroup>
            <InputLabel>
              <FaPhone /> Téléphone
            </InputLabel>
            <StyledInput
              type="tel"
              name="phoneNumber"
              value={hotel.phoneNumber}
              onChange={handleChange}
              required
              placeholder="123456789"
            />
          </FormGroup>

          

          <SectionTitle>
            <FaInfoCircle /> Description
          </SectionTitle>
          
          <FormGroup>
            <InputLabel>
              <FaInfoCircle /> Description de l'Hôtel
            </InputLabel>
            <StyledTextarea
              name="description"
              value={hotel.description || ''}
              onChange={handleChange}
              rows="5"
              placeholder="Décrivez les caractéristiques uniques de votre hôtel..."
            />
          </FormGroup>

          <SectionTitle>
            <FaWifi /> Image
          </SectionTitle>
          
          <FormGroup>
            <InputLabel>
              <FaWifi /> Modifier les Photos
            </InputLabel>
            <ImageUploadContainer>
              <ImageUploadLabel>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef} // Attach the ref to the file input
                  onChange={handleImageChange}
                  style={{ display: "none" }}
                />
                Sélectionner une Image
              </ImageUploadLabel>
              <ImagePreview>
                <GetImage imageName={hotel.image} alt="Aperçu" />
              </ImagePreview>
            </ImageUploadContainer>
          </FormGroup>

          {error && <ErrorText>{error}</ErrorText>}

          <ButtonGroup>
            <SubmitButton type="submit" disabled={!validForm}>
              <FaSave /> Enregistrer les Modifications
            </SubmitButton>
            <BackButton type="button" onClick={() => navigate('/admin-dashboard')}>
              <FaArrowLeft /> Retour au Tableau de Bord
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