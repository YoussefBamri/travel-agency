import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash, FaPlus, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import HotelService from '../api/hotels';

export default function ManageHotels() {
  const [hotels, setHotels] = useState({content: [], empty: true, last: true});
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [newHotel, setNewHotel] = useState({
    name: '',
    location: '',
    rating: '',
    price: '',
  });

  const navigate = useNavigate();

  React.useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await HotelService.getHotels(currentPage);
        if (response) {
          setHotels(response);
          setTotalPages(response.totalPages || 0);
        } else {
          console.error('Failed to fetch hotels data');
        }
      } catch (error) {
        console.error('Error fetching hotels:', error);
      }
    };
    fetchDashboardData();
  }, [currentPage]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewHotel(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addHotelForm = () => {
    navigate('/add-hotel');
  };

  const addHotel = () => {
    if (newHotel.name && newHotel.location && newHotel.rating && newHotel.price) {
      setHotels([
        ...hotels,
        {
          id: hotels.length + 1,
          ...newHotel
        }
      ]);
      setNewHotel({ name: '', location: '', rating: '', price: '' });
    }
  };

  const deleteHotel = (id) => {
    setHotels(hotels.filter(hotel => hotel.id !== id));
  };

  const editHotel = (hotel) => {
    navigate('/edit-hotel', { state: { hotel } });
  };

  const handleNextPage = () => {
      setCurrentPage(prevPage => prevPage + 1);
  };

  const handlePreviousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prevPage => prevPage - 1);
    }
  };

  return (
    <GradientBackground>
      <GlassContainer>
        <TitleContainer>
          <MainTitle>Manage Hotels</MainTitle>
          <Subtitle>Explore and manage your hotel offerings</Subtitle>
        </TitleContainer>

        <ActionBar>
          <AddButton onClick={addHotelForm}>
            <FaPlus style={{ marginRight: '8px' }} />
            Add New Hotel
          </AddButton>
        </ActionBar>

        <HotelGrid>
          {hotels.content.map(hotel => (
            <HotelCard key={hotel.id}>
              <HotelContent>
                <HotelName>{hotel.name}</HotelName>
                <HotelDetail><strong>Hotel ID:</strong> {hotel.id}</HotelDetail>
                <HotelDetail><strong>Country:</strong> {hotel.country.name}</HotelDetail>
                <HotelDetail><strong>City:</strong> {hotel.city}</HotelDetail>
                <HotelDetail><strong>Location:</strong> {hotel.location}</HotelDetail>
                <HotelDetail><strong>Price:</strong> {hotel.pricePerNight} dt per night</HotelDetail>
                <HotelDetail><strong>Rating:</strong> {hotel.starRating} stars</HotelDetail>
              </HotelContent>
              <CardActions>
                <EditButton onClick={() => editHotel(hotel)}>
                  <FaEdit style={{ marginRight: '8px' }} />
                  Edit
                </EditButton>
                <DeleteButton onClick={() => deleteHotel(hotel.id)}>
                  <FaTrash style={{ marginRight: '8px' }} />
                  Delete
                </DeleteButton>
              </CardActions>
            </HotelCard>
          ))}
        </HotelGrid>

        <PaginationContainer>
          <PaginationButton onClick={handlePreviousPage} disabled={currentPage === 0}>
            <FaArrowLeft style={{ marginRight: '8px' }} />
            Previous
          </PaginationButton>
          <PageIndicator>Page {currentPage + 1} {totalPages > 0 && `of ${totalPages}`}</PageIndicator>
          <PaginationButton onClick={handleNextPage} disabled={hotels.last}>
            Next
            <FaArrowRight style={{ marginLeft: '8px' }} />
          </PaginationButton>
        </PaginationContainer>
      </GlassContainer>
    </GradientBackground>
  );
}

// Styled components
const GradientBackground = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #FFDEE9 0%, #B5FFFC 100%); /* Nouvelle palette de couleurs */
  padding: 40px 20px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
`;

const GlassContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const TitleContainer = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const MainTitle = styled.h2`
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 8px;
  font-weight: 700;
`;

const Subtitle = styled.p`
  font-size: 1rem;
  color: #7f8c8d;
  margin: 0;
`;

const ActionBar = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 30px;
`;

const AddButton = styled.button`
  background: linear-gradient(135deg, #6B73FF 0%, #000DFF 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 50px;
  cursor: pointer;
  display: flex;
  align-items: center;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(107, 115, 255, 0.3);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(107, 115, 255, 0.4);
  }
`;

const HotelGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 25px;
  margin-bottom: 40px;
`;

const HotelCard = styled.div`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  }
`;

const HotelContent = styled.div`
  padding: 25px;
`;

const HotelName = styled.h3`
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 15px;
  font-weight: 600;
`;

const HotelDetail = styled.p`
  font-size: 0.95rem;
  color: #34495e;
  margin-bottom: 8px;
  line-height: 1.5;
`;

const CardActions = styled.div`
  display: flex;
  padding: 15px 25px;
  background: #f9f9f9;
  border-top: 1px solid #eee;
  gap: 15px;
`;

const DeleteButton = styled.button`
  background: linear-gradient(135deg, #FF6B6B 0%, #FF0000 100%);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 50px;
  cursor: pointer;
  display: flex;
  align-items: center;
  font-weight: 500;
  flex: 1;
  justify-content: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(255, 107, 107, 0.3);
  }
`;

const EditButton = styled.button`
  background: linear-gradient(135deg, #4DABFF 0%, #0077FF 100%);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 50px;
  cursor: pointer;
  display: flex;
  align-items: center;
  font-weight: 500;
  flex: 1;
  justify-content: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(77, 171, 255, 0.3);
  }
`;

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 40px;
`;

const PaginationButton = styled.button`
  background: ${props => props.disabled ? '#bdc3c7' : 'linear-gradient(135deg, #6B73FF 0%, #000DFF 100%)'};
  color: white;
  border: none;
  padding: 10px 25px;
  border-radius: 50px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  display: flex;
  align-items: center;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(107, 115, 255, 0.3);
  }
`;

const PageIndicator = styled.span`
  font-size: 1rem;
  color: #7f8c8d;
  font-weight: 500;
`;