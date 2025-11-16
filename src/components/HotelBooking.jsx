import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaHotel, FaCalendarAlt, FaBed, FaMoneyBillWave } from 'react-icons/fa';

export default function HotelBooking() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ici, vous devrez implémenter l'appel API pour récupérer les hôtels
    // Pour l'instant, on utilise des données fictives
    const mockHotels = [
      {
        id: 1,
        name: "Grand Hôtel Royal",
        description: "Un hôtel luxueux au cœur de la ville",
        price: 200,
        stars: 5,
        rooms: 120,
        image: "https://example.com/hotel1.jpg"
      },
      // Ajoutez plus d'hôtels ici
    ];

    setHotels(mockHotels);
    setLoading(false);
  }, []);

  return (
    <Container>
      <Title>Réservation d'Hôtel</Title>
      <SearchSection>
        <SearchInput type="text" placeholder="Rechercher un hôtel..." />
        <FilterContainer>
          <Filter>
            <label>Prix max:</label>
            <input type="number" min="0" />
          </Filter>
          <Filter>
            <label>Étoiles:</label>
            <select>
              <option value="">Tous</option>
              <option value="5">5 étoiles</option>
              <option value="4">4 étoiles</option>
              <option value="3">3 étoiles</option>
            </select>
          </Filter>
        </FilterContainer>
      </SearchSection>

      <HotelGrid>
        {loading ? (
          <p>Chargement des hôtels...</p>
        ) : (
          hotels.map(hotel => (
            <HotelCard key={hotel.id}>
              <HotelImage src={hotel.image} alt={hotel.name} />
              <HotelInfo>
                <h3>{hotel.name}</h3>
                <p>{hotel.description}</p>
                <HotelDetails>
                  <Detail>
                    <FaBed /> {hotel.rooms} chambres
                  </Detail>
                  <Detail>
                    <FaMoneyBillWave /> {hotel.price}€ / nuit
                  </Detail>
                </HotelDetails>
                <BookButton>Réserver maintenant</BookButton>
              </HotelInfo>
            </HotelCard>
          ))
        )}
      </HotelGrid>
    </Container>
  );
}

const Container = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h1`
  text-align: center;
  color: #1a1a1a;
  margin-bottom: 2rem;
`;

const SearchSection = styled.div`
  margin-bottom: 2rem;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 1rem;
  font-size: 1rem;
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const Filter = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  select, input {
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
  }
`;

const HotelGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
`;

const HotelCard = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }
`;

const HotelImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const HotelInfo = styled.div`
  padding: 1rem;

  h3 {
    margin: 0 0 0.5rem 0;
    color: #1a1a1a;
  }

  p {
    color: #666;
    margin-bottom: 1rem;
  }
`;

const HotelDetails = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

const Detail = styled.span`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #666;
`;

const BookButton = styled.button`
  width: 100%;
  padding: 0.8rem;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #0056b3;
  }
`;
