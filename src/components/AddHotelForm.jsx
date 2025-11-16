import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

export default function AddHotelForm({ onAdd }) {
  const [hotel, setHotel] = useState({
    name: '',
    location: '',
    rating: '',
    price: '',
    description: '',
    image: null,
    amenities: [],
    roomTypes: [],
    checkInTime: '',
    checkOutTime: '',
    address: '',
    phoneNumber: '',
    email: '',
    website: '',
    stars: '',
    totalRooms: '',
    availableRooms: ''
  });

  const [error, setError] = useState('');
  const [validForm, setValidForm] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setHotel({ ...hotel, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setHotel({ ...hotel, image: URL.createObjectURL(file) });
    }
  };

  const validateForm = () => {
    const {
      name,
      location,
      rating,
      price,
      description,
      address,
      phoneNumber,
      email,
      totalRooms,
      availableRooms,
      checkInTime,
      checkOutTime,
    } = hotel;
    if (
      !name ||
      !location ||
      !rating ||
      !price ||
      !description ||
      !address ||
      !phoneNumber ||
      !email ||
      !totalRooms ||
      !availableRooms ||
      !checkInTime ||
      !checkOutTime
    ) {
      setValidForm(false);
      setError('Tous les champs sont obligatoires');
      return false;
    }
    if (parseFloat(rating) < 0 || parseFloat(rating) > 5) {
      setValidForm(false);
      setError('La note doit être comprise entre 0 et 5');
      return false;
    }
    if (parseFloat(price) <= 0) {
      setValidForm(false);
      setError('Le prix doit être supérieur à zéro');
      return false;
    }
    setValidForm(true);
    setError('');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onAdd(hotel);
      setSuccessMessage('Hôtel ajouté avec succès !');
      setHotel({
        name: '',
        location: '',
        rating: '',
        price: '',
        description: '',
        image: null,
        amenities: [],
        roomTypes: [],
        checkInTime: '',
        checkOutTime: '',
        address: '',
        phoneNumber: '',
        email: '',
        website: '',
        stars: '',
        totalRooms: '',
        availableRooms: '',
      });
    }
  };

  return (
    <FormContainer>
      <BackgroundOverlay />
      <FormCard>
        <FormHeader>
          <h2>Add New Hotel</h2>
          <p>Please fill in all required hotel information</p>
        </FormHeader>

        <StyledForm onSubmit={handleSubmit}>
          <FormSection>
            <FormGroup>
              <label>Nom de l'hôtel</label>
              <Input
                type="text"
                name="name"
                value={hotel.name}
                onChange={handleChange}
                required
                minLength="3"
                placeholder="Saisissez le nom de l'hôtel"
              />
            </FormGroup>

            <FormGroup>
              <label>Étoiles</label>
              <Input
                type="number"
                name="stars"
                value={hotel.stars}
                onChange={handleChange}
                min="1"
                max="5"
                required
                placeholder="Nombre d'étoiles (1-5)"
              />
            </FormGroup>
          </FormSection>

          <FormSection>
            <FormGroup>
              <label>Adresse</label>
              <Input
                type="text"
                name="address"
                value={hotel.address}
                onChange={handleChange}
                required
                placeholder="Adresse complète de l'hôtel"
              />
            </FormGroup>

            <FormGroup>
              <label>Localisation</label>
              <Input
                type="text"
                name="location"
                value={hotel.location}
                onChange={handleChange}
                required
                placeholder="Ville, Pays"
              />
            </FormGroup>
          </FormSection>

          <FormSection>
            <FormGroup>
              <label>Téléphone</label>
              <Input
                type="tel"
                name="phoneNumber"
                value={hotel.phoneNumber}
                onChange={handleChange}
                required
                placeholder="Numéro de téléphone"
              />
            </FormGroup>

            <FormGroup>
              <label>Email</label>
              <Input
                type="email"
                name="email"
                value={hotel.email}
                onChange={handleChange}
                required
                placeholder="Adresse email"
              />
            </FormGroup>
          </FormSection>

          <FormSection>
            <FormGroup>
              <label>Site web</label>
              <Input
                type="url"
                name="website"
                value={hotel.website}
                onChange={handleChange}
                placeholder="URL du site web"
              />
            </FormGroup>

            <FormGroup>
              <label>Note</label>
              <Input
                type="number"
                name="rating"
                value={hotel.rating}
                onChange={handleChange}
                min="0"
                max="5"
                step="0.1"
                required
                placeholder="Note sur 5"
              />
            </FormGroup>
          </FormSection>

          <FormSection>
            <FormGroup>
              <label>Nombre total de chambres</label>
              <Input
                type="number"
                name="totalRooms"
                value={hotel.totalRooms}
                onChange={handleChange}
                min="1"
                required
                placeholder="Nombre total de chambres"
              />
            </FormGroup>

            <FormGroup>
              <label>Chambres disponibles</label>
              <Input
                type="number"
                name="availableRooms"
                value={hotel.availableRooms}
                onChange={handleChange}
                min="0"
                required
                placeholder="Chambres disponibles"
              />
            </FormGroup>
          </FormSection>

          <FormSection>
            <FormGroup>
              <label>Heure d'arrivée</label>
              <Input
                type="time"
                name="checkInTime"
                value={hotel.checkInTime}
                onChange={handleChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <label>Heure de départ</label>
              <Input
                type="time"
                name="checkOutTime"
                value={hotel.checkOutTime}
                onChange={handleChange}
                required
              />
            </FormGroup>
          </FormSection>

          <FormGroup>
            <label>Prix par nuit (€)</label>
            <Input
              type="number"
              name="price"
              value={hotel.price}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
              placeholder="Prix par nuit"
            />
          </FormGroup>

          <FormGroup>
            <label>Description</label>
            <TextArea
              name="description"
              value={hotel.description}
              onChange={handleChange}
              rows="4"
              placeholder="Décrivez l'hôtel et ses caractéristiques..."
              required
            />
          </FormGroup>

          <FormGroup>
            <label>Équipements (séparés par des virgules)</label>
            <TextArea
              name="amenities"
              value={Array.isArray(hotel.amenities) ? hotel.amenities.join(', ') : ''}
              onChange={(e) => setHotel({ ...hotel, amenities: e.target.value.split(',').map(item => item.trim()) })}
              rows="2"
              placeholder="WiFi, Piscine, Spa, Restaurant, etc."
              required
            />
          </FormGroup>

          <FormGroup>
            <label>Types de chambres (séparés par des virgules)</label>
            <TextArea
              name="roomTypes"
              value={Array.isArray(hotel.roomTypes) ? hotel.roomTypes.join(', ') : ''}
              onChange={(e) => setHotel({ ...hotel, roomTypes: e.target.value.split(',').map(item => item.trim()) })}
              rows="2"
              placeholder="Simple, Double, Suite, etc."
              required
            />
          </FormGroup>

          <FormGroup>
            <label>Images</label>
            <ImageUploadContainer>
              <ImageUploadLabel>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: 'none' }}
                />
                Choisir une image
              </ImageUploadLabel>
              {hotel.image && (
                <ImagePreviewContainer>
                  <ImagePreview src={hotel.image} alt="Aperçu" />
                </ImagePreviewContainer>
              )}
            </ImageUploadContainer>
          </FormGroup>

          {error && <ErrorText>{error}</ErrorText>}
          {successMessage && <SuccessText>{successMessage}</SuccessText>}

          <ButtonGroup>
            <PrimaryButton type="submit" disabled={!validForm}>
              Ajouter l'hôtel
            </PrimaryButton>
            <SecondaryButton type="button" onClick={() => navigate('/admin-dashboard')}>
              Retour au tableau de bord
            </SecondaryButton>
          </ButtonGroup>
        </StyledForm>
      </FormCard>
    </FormContainer>
  );
}

// Nouveaux styles professionnels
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
  background: url('https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80') no-repeat center center;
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
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 800px;
  overflow: hidden;
`;

const FormHeader = styled.div`
  background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
  color: white;
  padding: 1.5rem 2rem;
  text-align: center;

  h2 {
    margin: 0;
    font-size: 1.8rem;
    font-weight: 600;
  }

  p {
    margin: 0.5rem 0 0;
    opacity: 0.9;
    font-size: 0.95rem;
  }
`;

const StyledForm = styled.form`
  padding: 2rem;
`;

const FormSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.25rem;

  label {
    display: block;
    margin-bottom: 0.5rem;
    color: #374151;
    font-weight: 500;
    font-size: 0.95rem;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s;
  background-color: #f9fafb;

  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    outline: none;
    background-color: white;
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s;
  background-color: #f9fafb;
  resize: vertical;
  min-height: 100px;

  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    outline: none;
    background-color: white;
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const ErrorText = styled.p`
  color: #dc2626;
  font-size: 0.9rem;
  margin: -0.5rem 0 1rem;
  padding: 0.75rem;
  background-color: #fef2f2;
  border-radius: 6px;
  border-left: 3px solid #dc2626;
`;

const SuccessText = styled.p`
  color: #16a34a;
  font-size: 0.9rem;
  margin: -0.5rem 0 1rem;
  padding: 0.75rem;
  background-color: #f0fdf4;
  border-radius: 6px;
  border-left: 3px solid #16a34a;
  text-align: center;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const PrimaryButton = styled.button`
  flex: 1;
  padding: 0.875rem 1.5rem;
  background-color: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #1d4ed8;
  }

  &:disabled {
    background-color: #9ca3af;
    cursor: not-allowed;
  }
`;

const SecondaryButton = styled.button`
  flex: 1;
  padding: 0.875rem 1.5rem;
  background-color: white;
  color: #2563eb;
  border: 1px solid #2563eb;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #f0f4ff;
  }
`;

const ImageUploadContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: #f8fafc;
  padding: 1rem;
  border-radius: 8px;
  border: 2px dashed #e2e8f0;
`;

const ImageUploadLabel = styled.label`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  background-color: #fff;
  color: #2563eb;
  border: 1px solid #2563eb;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #2563eb;
    color: white;
  }
`;

const ImagePreviewContainer = styled.div`
  border-radius: 8px;
  overflow: hidden;
  background-color: white;
  padding: 0.5rem;
  border: 1px solid #e5e7eb;
`;

const ImagePreview = styled.img`
  width: 100%;
  max-height: 200px;
  object-fit: cover;
  border-radius: 6px;
`;