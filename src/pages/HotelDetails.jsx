import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { 
  FaMapMarkerAlt, 
  FaStar, 
  FaRegStar, 
  FaHeart, 
  FaRegHeart, 
  FaWifi, 
  FaSwimmingPool, 
  FaParking, 
  FaUtensils,
  FaSpa,
  FaDumbbell,
  FaConciergeBell,
  FaSnowflake,
  FaTv,
  FaCocktail
} from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { MdOutlineBeachAccess, MdFamilyRestroom, MdPets } from "react-icons/md";
import { GiDesk, GiMoneyStack } from "react-icons/gi";
import { BsCalendarCheck } from "react-icons/bs";

// Données statiques de l'hôtel
const hotelData = {
  id: 1,
  title: "La Badira",
  location: "Hammamet, Tunisie",
  description: "Hôtel de luxe exclusivement réservé aux adultes, offrant une expérience exceptionnelle avec vue sur la mer Méditerranée.",
  rating: 5,
  price: 250,
  currency: "€",
  images: [
    "https://via.placeholder.com/800x500?text=La+Badira+1",
    "https://via.placeholder.com/800x500?text=La+Badira+2",
    "https://via.placeholder.com/800x500?text=La+Badira+3",
    "https://via.placeholder.com/800x500?text=La+Badira+4",
    "https://via.placeholder.com/800x500?text=La+Badira+5"
  ],
  amenities: [
    { icon: <FaWifi />, name: "Wi-Fi gratuit" },
    { icon: <FaSwimmingPool />, name: "Piscine extérieure" },
    { icon: <FaParking />, name: "Parking gratuit" },
    { icon: <FaUtensils />, name: "Restaurant" },
    { icon: <FaSpa />, name: "Spa & bien-être" },
    { icon: <FaDumbbell />, name: "Salle de sport" },
    { icon: <FaConciergeBell />, name: "Service en chambre" },
    { icon: <FaSnowflake />, name: "Air conditionné" },
    { icon: <FaTv />, name: "TV écran plat" },
    { icon: <FaCocktail />, name: "Bar" },
    { icon: <MdOutlineBeachAccess />, name: "Accès direct à la plage" },
    { icon: <MdFamilyRestroom />, name: "Adapté aux familles" }
  ],
  rooms: [
    {
      id: 1,
      type: "Chambre Deluxe Vue Mer",
      description: "Chambre spacieuse avec balcon offrant une vue imprenable sur la mer. Lit king-size, salle de bain en marbre.",
      price: 250,
      size: "35 m²",
      capacity: "2 adultes",
      image: "https://via.placeholder.com/400x300?text=Chambre+Deluxe"
    },
    {
      id: 2,
      type: "Suite Junior",
      description: "Suite élégante avec espace salon séparé. Vue sur les jardins de l'hôtel. Service de concierge disponible.",
      price: 350,
      size: "50 m²",
      capacity: "2 adultes + 1 enfant",
      image: "https://via.placeholder.com/400x300?text=Suite+Junior"
    },
    {
      id: 3,
      type: "Suite Présidentielle",
      description: "Notre suite la plus luxueuse avec terrasse privée, jacuzzi et service de majordome 24h/24.",
      price: 600,
      size: "90 m²",
      capacity: "2 adultes + 2 enfants",
      image: "https://via.placeholder.com/400x300?text=Suite+Presidentielle"
    }
  ],
  reviews: [
    {
      id: 1,
      author: "Jean Dupont",
      rating: 5,
      date: "15/06/2023",
      comment: "Un séjour exceptionnel ! Le service est impeccable et la vue sur la mer est à couper le souffle."
    },
    {
      id: 2,
      author: "Marie Lambert",
      rating: 4,
      date: "22/05/2023",
      comment: "Très bel hôtel avec un spa magnifique. Petit bémol sur le temps d'attente au restaurant le soir."
    },
    {
      id: 3,
      author: "Ahmed Ben Salah",
      rating: 5,
      date: "10/04/2023",
      comment: "L'établissement est tout simplement parfait. Nous reviendrons certainement !"
    }
  ]
};

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(138, 43, 226, 0.4); }
  70% { box-shadow: 0 0 0 10px rgba(138, 43, 226, 0); }
  100% { box-shadow: 0 0 0 0 rgba(138, 43, 226, 0); }
`;

const HotelDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const [selectedRoom, setSelectedRoom] = useState(null);

  // En réalité, vous feriez une requête API ici pour récupérer les données de l'hôtel
  const hotel = hotelData;

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === hotel.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? hotel.images.length - 1 : prevIndex - 1
    );
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= rating ? (
          <FaStar key={i} className="star filled" />
        ) : (
          <FaRegStar key={i} className="star" />
        )
      );
    }
    return stars;
  };

  const handleBookNow = (room) => {
    setSelectedRoom(room);
    navigate("/reservation", { state: { hotel, room } });
  };

  if (!hotel) {
    return <div>Chargement...</div>;
  }

  return (
    <HotelDetailContainer>
      <BackButton onClick={() => navigate(-1)}>
        <IoIosArrowBack /> Retour aux résultats
      </BackButton>

      <HotelHeader>
        <h1>{hotel.title}</h1>
        <div className="location">
          <FaMapMarkerAlt /> {hotel.location}
        </div>
        <div className="rating">
          {renderStars(hotel.rating)}
          <span>{hotel.rating}/5</span>
        </div>
        <FavoriteButton onClick={toggleFavorite} isFavorite={isFavorite}>
          {isFavorite ? <FaHeart /> : <FaRegHeart />}
          {isFavorite ? "Enregistré" : "Enregistrer"}
        </FavoriteButton>
      </HotelHeader>

      <ImageGallery>
        <MainImage 
          style={{ backgroundImage: `url(${hotel.images[currentImageIndex]})` }} 
          onClick={nextImage}
        >
          <NavigationButton direction="left" onClick={(e) => {
            e.stopPropagation();
            prevImage();
          }}>
            &lt;
          </NavigationButton>
          <NavigationButton direction="right" onClick={(e) => {
            e.stopPropagation();
            nextImage();
          }}>
            &gt;
          </NavigationButton>
          <ImageCounter>
            {currentImageIndex + 1} / {hotel.images.length}
          </ImageCounter>
        </MainImage>
        <ThumbnailContainer>
          {hotel.images.map((image, index) => (
            <Thumbnail
              key={index}
              style={{ backgroundImage: `url(${image})` }}
              active={index === currentImageIndex}
              onClick={() => setCurrentImageIndex(index)}
            />
          ))}
        </ThumbnailContainer>
      </ImageGallery>

      <HotelContent>
        <Tabs>
          <Tab 
            active={activeTab === "description"} 
            onClick={() => setActiveTab("description")}
          >
            Description
          </Tab>
          <Tab 
            active={activeTab === "rooms"} 
            onClick={() => setActiveTab("rooms")}
          >
            Chambres & Suites
          </Tab>
          <Tab 
            active={activeTab === "amenities"} 
            onClick={() => setActiveTab("amenities")}
          >
            Équipements
          </Tab>
          <Tab 
            active={activeTab === "reviews"} 
            onClick={() => setActiveTab("reviews")}
          >
            Avis ({hotel.reviews.length})
          </Tab>
        </Tabs>

        <TabContent>
          {activeTab === "description" && (
            <DescriptionSection>
              <h2>À propos de {hotel.title}</h2>
              <p>{hotel.description}</p>
              
              <PriceBox>
                <div className="price-header">
                  <h3>À partir de</h3>
                  <div className="price">
                    {hotel.price} {hotel.currency}
                    <span className="per-night">/nuit</span>
                  </div>
                </div>
                <BookButton onClick={() => handleBookNow(hotel.rooms[0])}>
                  Réserver maintenant
                </BookButton>
                <div className="tax-info">
                  Taxes et frais non inclus. Petit-déjeuner inclus.
                </div>
              </PriceBox>
            </DescriptionSection>
          )}

          {activeTab === "rooms" && (
            <RoomsSection>
              <h2>Nos Chambres & Suites</h2>
              <RoomList>
                {hotel.rooms.map((room) => (
                  <RoomCard key={room.id}>
                    <RoomImage style={{ backgroundImage: `url(${room.image})` }} />
                    <RoomDetails>
                      <h3>{room.type}</h3>
                      <RoomInfo>
                        <span><BsCalendarCheck /> {room.size}</span>
                        <span><MdFamilyRestroom /> {room.capacity}</span>
                      </RoomInfo>
                      <p>{room.description}</p>
                      <RoomPrice>
                        {room.price} {hotel.currency}
                        <span>/nuit</span>
                        <BookNowButton onClick={() => handleBookNow(room)}>
                          Réserver
                        </BookNowButton>
                      </RoomPrice>
                    </RoomDetails>
                  </RoomCard>
                ))}
              </RoomList>
            </RoomsSection>
          )}

          {activeTab === "amenities" && (
            <AmenitiesSection>
              <h2>Équipements & Services</h2>
              <AmenitiesGrid>
                {hotel.amenities.map((amenity, index) => (
                  <AmenityItem key={index}>
                    <AmenityIcon>{amenity.icon}</AmenityIcon>
                    <span>{amenity.name}</span>
                  </AmenityItem>
                ))}
              </AmenitiesGrid>
            </AmenitiesSection>
          )}

          {activeTab === "reviews" && (
            <ReviewsSection>
              <h2>Avis des clients</h2>
              <AverageRating>
                <div className="rating-number">{hotel.rating.toFixed(1)}</div>
                <div className="rating-stars">{renderStars(hotel.rating)}</div>
                <div className="rating-count">{hotel.reviews.length} avis</div>
              </AverageRating>
              
              <ReviewList>
                {hotel.reviews.map((review) => (
                  <ReviewCard key={review.id}>
                    <ReviewHeader>
                      <div className="author">{review.author}</div>
                      <div className="date">{review.date}</div>
                      <div className="stars">{renderStars(review.rating)}</div>
                    </ReviewHeader>
                    <ReviewComment>{review.comment}</ReviewComment>
                  </ReviewCard>
                ))}
              </ReviewList>
            </ReviewsSection>
          )}
        </TabContent>
      </HotelContent>

      <FixedBookingBar>
        <div className="price">
          À partir de <span>{hotel.price} {hotel.currency}</span> /nuit
        </div>
        <BookButton 
          onClick={() => handleBookNow(hotel.rooms[0])}
          className="fixed-book"
        >
          Réserver maintenant
        </BookButton>
      </FixedBookingBar>
    </HotelDetailContainer>
  );
};

const HotelDetailContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem 6rem;
  font-family: 'Montserrat', sans-serif;
  color: #2d3748;
  animation: ${fadeIn} 0.5s ease-out;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  color: #5a1ea1;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  transition: all 0.3s;
  margin-bottom: 1.5rem;

  &:hover {
    background: rgba(90, 30, 161, 0.1);
  }

  svg {
    font-size: 1.2rem;
  }
`;

const HotelHeader = styled.div`
  margin-bottom: 2rem;
  position: relative;

  h1 {
    font-size: 2.2rem;
    margin-bottom: 0.5rem;
    color: #2d3748;
    font-weight: 700;
  }

  .location {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #5a1ea1;
    font-size: 1.1rem;
    margin-bottom: 1rem;

    svg {
      color: #8a2be2;
    }
  }

  .rating {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    margin-bottom: 1.5rem;

    .star {
      color: #ffd700;
      font-size: 1.2rem;

      &.filled {
        color: #ffc107;
      }
    }

    span {
      margin-left: 0.5rem;
      font-weight: 600;
      color: #4a5568;
    }
  }

  @media (max-width: 768px) {
    h1 {
      font-size: 1.8rem;
    }
  }
`;

const FavoriteButton = styled.button`
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: ${({ isFavorite }) => isFavorite ? '#feb2b2' : 'rgba(0, 0, 0, 0.05)'};
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  color: ${({ isFavorite }) => isFavorite ? '#e53e3e' : '#4a5568'};

  &:hover {
    background: ${({ isFavorite }) => isFavorite ? '#feb2b2' : 'rgba(0, 0, 0, 0.1)'};
  }

  svg {
    font-size: 1.1rem;
  }
`;

const ImageGallery = styled.div`
  margin-bottom: 3rem;
`;

const MainImage = styled.div`
  width: 100%;
  height: 500px;
  background-size: cover;
  background-position: center;
  border-radius: 1rem;
  margin-bottom: 1rem;
  position: relative;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: scale(1.005);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 768px) {
    height: 350px;
  }

  @media (max-width: 480px) {
    height: 250px;
  }
`;

const NavigationButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.8);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: bold;
  color: #5a1ea1;
  cursor: pointer;
  transition: all 0.3s;
  z-index: 2;

  &:hover {
    background: white;
    transform: translateY(-50%) scale(1.1);
  }

  ${({ direction }) => direction === 'left' ? 'left: 20px;' : 'right: 20px;'}
`;

const ImageCounter = styled.div`
  position: absolute;
  bottom: 20px;
  right: 20px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 2rem;
  font-size: 0.9rem;
`;

const ThumbnailContainer = styled.div`
  display: flex;
  gap: 0.8rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;

  &::-webkit-scrollbar {
    height: 5px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 5px;
  }
`;

const Thumbnail = styled.div`
  min-width: 100px;
  height: 70px;
  background-size: cover;
  background-position: center;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.3s;
  border: 2px solid ${({ active }) => active ? '#8a2be2' : 'transparent'};
  opacity: ${({ active }) => active ? 1 : 0.7};

  &:hover {
    opacity: 1;
    transform: scale(1.05);
  }
`;

const HotelContent = styled.div`
  display: flex;
  flex-direction: column;
`;

const Tabs = styled.div`
  display: flex;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 2rem;
  gap: 1rem;
  overflow-x: auto;

  @media (max-width: 768px) {
    gap: 0.5rem;
  }
`;

const Tab = styled.button`
  padding: 0.8rem 1.5rem;
  background: none;
  border: none;
  font-size: 1rem;
  font-weight: 600;
  color: ${({ active }) => active ? '#5a1ea1' : '#718096'};
  cursor: pointer;
  position: relative;
  white-space: nowrap;

  &:after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    height: 3px;
    background: ${({ active }) => active ? '#8a2be2' : 'transparent'};
    border-radius: 3px 3px 0 0;
  }

  &:hover {
    color: #5a1ea1;
  }

  @media (max-width: 768px) {
    padding: 0.6rem 1rem;
    font-size: 0.9rem;
  }
`;

const TabContent = styled.div`
  animation: ${fadeIn} 0.3s ease-out;
`;

const DescriptionSection = styled.div`
  h2 {
    font-size: 1.8rem;
    margin-bottom: 1.5rem;
    color: #2d3748;
  }

  p {
    line-height: 1.7;
    color: #4a5568;
    margin-bottom: 2rem;
    font-size: 1.1rem;
  }
`;

const PriceBox = styled.div`
  background: #f9f5ff;
  border-radius: 1rem;
  padding: 1.5rem;
  border: 1px solid #e9d8fd;
  max-width: 400px;
  margin-top: 2rem;

  .price-header {
    margin-bottom: 1rem;

    h3 {
      font-size: 1rem;
      color: #718096;
      margin-bottom: 0.3rem;
      font-weight: 500;
    }

    .price {
      font-size: 2rem;
      font-weight: 700;
      color: #5a1ea1;

      .per-night {
        font-size: 1rem;
        color: #718096;
        font-weight: 400;
      }
    }
  }

  .tax-info {
    font-size: 0.8rem;
    color: #718096;
    margin-top: 1rem;
  }

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const BookButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #8a2be2 0%, #5a1ea1 100%);
  color: white;
  border: none;
  border-radius: 0.8rem;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(138, 43, 226, 0.3);

  &:hover {
    background: linear-gradient(135deg, #7b1fa2 0%, #4a148c 100%);
    animation: ${pulse} 1s;
    transform: translateY(-2px);
  }

  &.fixed-book {
    width: auto;
    padding: 0.8rem 2rem;
    margin-left: 1rem;
  }
`;

const RoomsSection = styled.div`
  h2 {
    font-size: 1.8rem;
    margin-bottom: 1.5rem;
    color: #2d3748;
  }
`;

const RoomList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const RoomCard = styled.div`
  display: flex;
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const RoomImage = styled.div`
  width: 300px;
  height: 200px;
  background-size: cover;
  background-position: center;
  flex-shrink: 0;

  @media (max-width: 768px) {
    width: 100%;
    height: 180px;
  }
`;

const RoomDetails = styled.div`
  flex: 1;
  padding: 1.5rem;

  h3 {
    font-size: 1.3rem;
    margin-bottom: 0.8rem;
    color: #2d3748;
  }

  p {
    color: #4a5568;
    line-height: 1.6;
    margin: 1rem 0;
  }
`;

const RoomInfo = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-bottom: 0.5rem;
  color: #5a1ea1;
  font-size: 0.9rem;

  span {
    display: flex;
    align-items: center;
    gap: 0.3rem;
  }

  svg {
    font-size: 0.9rem;
  }
`;

const RoomPrice = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1.5rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: #5a1ea1;

  span {
    font-size: 1rem;
    color: #718096;
    font-weight: 400;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
`;

const BookNowButton = styled.button`
  padding: 0.6rem 1.5rem;
  background: linear-gradient(135deg, #8a2be2 0%, #5a1ea1 100%);
  color: white;
  border: none;
  border-radius: 0.6rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 10px rgba(138, 43, 226, 0.3);

  &:hover {
    background: linear-gradient(135deg, #7b1fa2 0%, #4a148c 100%);
    transform: translateY(-2px);
  }
`;

const AmenitiesSection = styled.div`
  h2 {
    font-size: 1.8rem;
    margin-bottom: 1.5rem;
    color: #2d3748;
  }
`;

const AmenitiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;

  @media (max-width: 480px) {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }
`;

const AmenityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem;
  background: rgba(138, 43, 226, 0.05);
  border-radius: 0.5rem;
  transition: all 0.3s;

  &:hover {
    background: rgba(138, 43, 226, 0.1);
    transform: translateY(-3px);
  }
`;

const AmenityIcon = styled.div`
  color: #8a2be2;
  font-size: 1.2rem;
  width: 30px;
  height: 30px;
  background: rgba(138, 43, 226, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ReviewsSection = styled.div`
  h2 {
    font-size: 1.8rem;
    margin-bottom: 1.5rem;
    color: #2d3748;
  }
`;

const AverageRating = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: #f9f5ff;
  border-radius: 1rem;

  .rating-number {
    font-size: 3rem;
    font-weight: 700;
    color: #5a1ea1;
  }

  .rating-stars {
    display: flex;
    gap: 0.2rem;

    .star {
      font-size: 1.5rem;
      color: #ffc107;
    }
  }

  .rating-count {
    color: #718096;
    margin-left: auto;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;

    .rating-count {
      margin-left: 0;
    }
  }
`;

const ReviewList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ReviewCard = styled.div`
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const ReviewHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;

  .author {
    font-weight: 600;
    color: #2d3748;
  }

  .date {
    color: #718096;
    font-size: 0.9rem;
  }

  .stars {
    display: flex;
    gap: 0.2rem;
    margin-left: auto;

    .star {
      color: #ffc107;
      font-size: 1rem;
    }
  }
`;

const ReviewComment = styled.p`
  color: #4a5568;
  line-height: 1.7;
`;

const FixedBookingBar = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  padding: 1rem;
  box-shadow: 0 -5px 15px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;

  .price {
    font-size: 1.2rem;
    color: #4a5568;

    span {
      font-weight: 700;
      color: #5a1ea1;
    }
  }

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;

    .price {
      font-size: 1rem;
    }
  }
`;

export default HotelDetail;