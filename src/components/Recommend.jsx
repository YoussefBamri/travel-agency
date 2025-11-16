import React, { useEffect, useState } from "react";
import { useLanguage } from '../context/LanguageContext';
import { useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import Destination1 from "../assets/Destination1.png";
import Destination2 from "../assets/Destination2.png";
import Destination3 from "../assets/Destination3.png";
import Destination4 from "../assets/Destination4.png";
import Destination5 from "../assets/Destination5.png";
import Destination6 from "../assets/Destination6.png";
import { FaStar, FaMapMarkerAlt, FaHotel, FaPlane } from "react-icons/fa";
import TripService from "../api/Trips";
import HotelService from "../api/hotels";
import GetImage from "../api/getImage";
import GetCurrentPerMaxReservations from "../api/getCurPerMax";

export default function Recommend({ data }) {
  const { currentLanguage, translations } = useLanguage();
  const [active, setActive] = useState(1);

  return (
    <Section id="recommend">
      <div className="section-header">
        <h2 className="section-title">{translations[currentLanguage.code].recommendTitle}</h2>
        <p className="section-subtitle">{translations[currentLanguage.code].recommendSubtitle}</p>
      </div>
      
      <div className="packages">
        <ul className="tabs">
          <li
            className={active === 1 ? "active" : ""}
            onClick={() => setActive(1)}
          >
            <FaPlane className="tab-icon" />
            <span>{translations[currentLanguage.code].ourTrips}</span>
          </li>
          <li
            className={active === 2 ? "active" : ""}
            onClick={() => setActive(2)}
          >
            <FaHotel className="tab-icon" />
            <span>{translations[currentLanguage.code].bookNow}</span>
          </li>
        </ul>
      </div>
      
      <div className="offers">
        {active === 1 && <TripOffers />}
        {active === 2 && <HotelOffers />}
      </div>
      
      <div className="see-more">
        <button className="see-more-btn">
          {translations[currentLanguage.code].seeMore}
          <span className="arrow">&rarr;</span>
        </button>
      </div>
    </Section>
  );
}

function TripOffers() {
  const navigate = useNavigate();
  const { currentLanguage, translations } = useLanguage();
  const [trips, setTrips] = useState({content: [], empty: true, last: true});

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await TripService.getTrips(3,0);
        if (response) {
          setTrips(response);
        } else {
          console.error('Failed to fetch trips data');
        }
      } catch (error) {
        console.error('Error fetching trips:', error);
      }
    };
    fetchTrips();
  }, []);

  const handleClick = (trip) => {
    navigate(`/register/${trip.id}`, { state: { trip } });
  };

  return (
    <div className="destinations">
      {trips.content.map((trip, index) => (
        <div
          className="destination-card"
          key={index}
        >
          <div className="card-image">
            <GetImage imageName={trip.image}/>
            <div className="rating">
              <FaStar className="star-icon" />
              <span>{trip.hotel.starRating}</span>
            </div>
          </div>
          <div className="card-content">
            <h3>{trip.destination.name}</h3>
            <p className="description">{trip.subTitle}</p>
            <div className="card-footer">
              <div className="price-info">
                <h4>{trip.price}€</h4>
                <span>/personne</span>
              </div>
              <div className="location">
                <FaMapMarkerAlt />
                <span>{trip.hotel.city}</span>
              </div>
            </div>
            <div className="booking-status">
              <span>Réservations : <GetCurrentPerMaxReservations tripId={trip.id} /></span>
            </div>
            <BookNowButton onClick={() => handleClick(trip)}>
              <FaPlane />
              {translations[currentLanguage.code].bookNow}
            </BookNowButton>
          </div>
        </div>
      ))}
    </div>
  );
}

function HotelOffers() {
  const navigate = useNavigate();
  const { currentLanguage } = useLanguage();
  const hotels = [
    {
      image: Destination4,
      title: "New Zealand",
      subTitle: "Luxury hotel in the heart of New Zealand with stunning mountain views",
      cost: "2,000",
      duration: "1 night stay",
      rating: 4.9,
      amenities: ["Spa", "Pool", "Gourmet"]
    },
    {
      image: Destination5,
      title: "Bora Bora",
      subTitle: "Overwater bungalows with private decks in the crystal clear lagoon",
      cost: "3,500",
      duration: "2 night stay",
      rating: 5.0,
      amenities: ["Private Beach", "Spa", "Diving"]
    },
    {
      image: Destination6,
      title: "London",
      subTitle: "Historic luxury hotel in central London with royal suite options",
      cost: "900",
      duration: "3 night stay",
      rating: 4.7,
      amenities: ["Concierge", "Fine Dining", "Spa"]
    },
  ];

  const handleClick = (hotel) => {
    navigate(`/register/${hotelTitle}`);
  };

  return (
    <div className="destinations">
      {hotels.map((hotel, index) => (
        <div
          className="destination-card"
          key={index}
          onClick={() => handleClick(hotel.title)}
        >
          <div className="card-image">
            <img src={hotel.image} alt={hotel.title} />
            <div className="rating">
              <FaStar className="star-icon" />
              <span>{hotel.rating}</span>
            </div>
          </div>
          <div className="card-content">
            <h3>{hotel.title}</h3>
            <p className="description">{hotel.subTitle}</p>
            
            <div className="features">
              {hotel.amenities.map((amenity, i) => (
                <span key={i} className="feature-tag">
                  <FaMapMarkerAlt className="feature-icon" />
                  {amenity}
                </span>
              ))}
            </div>
            
            <div className="card-footer">
              <div className="price-info">
                <h4>${hotel.cost}</h4>
                <span>{currentLanguage.code === 'en' ? 'per person' : 'par personne'} • {hotel.duration}</span>
              </div>
              <button className="book-now-btn">
                {currentLanguage.code === 'en' ? 'Book Now' : 'Réserver'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
`;

const BookNowButton = styled.button`
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 50px;
  background: linear-gradient(135deg, #4361ee, #3a0ca3);
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(67, 97, 238, 0.3);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;

  &:hover {
    background: linear-gradient(135deg, #3a0ca3, #4361ee);
    animation: ${pulse} 0.5s ease;
  }

  svg {
    font-size: 1.1rem;
  }
`;

const Section = styled.section`
  padding: 5rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  overflow: hidden;

  .section-header {
    text-align: center;
    margin-bottom: 3rem;
    animation: ${fadeIn} 0.8s ease-out;

    .section-title {
      font-size: 2.8rem;
      font-weight: 700;
      color: #03045e;
      margin-bottom: 1rem;
      background: linear-gradient(to right, #03045e, #4361ee);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .section-subtitle {
      font-size: 1.2rem;
      color: #555;
      max-width: 700px;
      margin: 0 auto;
      line-height: 1.6;
    }
  }

  .packages {
    display: flex;
    justify-content: center;
    margin: 3rem 0;

    .tabs {
      display: flex;
      list-style-type: none;
      background: rgba(67, 97, 238, 0.1);
      border-radius: 50px;
      padding: 0.5rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);

      li {
        display: flex;
        align-items: center;
        padding: 1rem 2.5rem;
        cursor: pointer;
        border-radius: 50px;
        transition: all 0.3s ease;
        font-weight: 500;
        color: #555;

        .tab-icon {
          margin-right: 0.8rem;
          font-size: 1.1rem;
        }

        &:hover {
          color: #4361ee;
          background: rgba(255, 255, 255, 0.5);
        }

        &.active {
          background: white;
          color: #4361ee;
          font-weight: 600;
          box-shadow: 0 5px 15px rgba(67, 97, 238, 0.2);
        }
      }
    }
  }

  .offers {
    margin: 2rem 0;
  }

  .destinations {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
    padding: 0 1rem;

    .destination-card {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1);
      cursor: pointer;
      position: relative;
      z-index: 1;

      &:hover {
        transform: translateY(-10px);
        box-shadow: 0 15px 40px rgba(67, 97, 238, 0.2);

        .card-image img {
          transform: scale(1.05);
        }

        .book-now-btn {
          background: linear-gradient(135deg, #3a0ca3, #4361ee);
        }
      }

      .card-image {
        height: 250px;
        overflow: hidden;
        position: relative;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .rating {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(255, 255, 255, 0.9);
          padding: 0.5rem 1rem;
          border-radius: 50px;
          display: flex;
          align-items: center;
          font-weight: 600;
          color: #03045e;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

          .star-icon {
            color: #ffd700;
            margin-right: 0.3rem;
            font-size: 1rem;
          }
        }
      }

      .card-content {
        padding: 1.5rem;

        h3 {
          font-size: 1.5rem;
          color: #03045e;
          margin-bottom: 0.8rem;
          font-weight: 700;
        }

        .description {
          color: #555;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
        }

        .features {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
          margin-bottom: 1.5rem;

          .feature-tag {
            display: flex;
            align-items: center;
            background: rgba(67, 97, 238, 0.1);
            color: #4361ee;
            padding: 0.5rem 1rem;
            border-radius: 50px;
            font-size: 0.85rem;
            font-weight: 500;

            .feature-icon {
              margin-right: 0.3rem;
              font-size: 0.8rem;
            }
          }
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 1rem;

          .price-info {
            h4 {
              font-size: 1.4rem;
              color: #4361ee;
              margin-bottom: 0.3rem;
              font-weight: 700;

              &.original-price {
                text-decoration: line-through;
                color: #a0aec0;
                font-size: 1.2rem;
                margin-right: 0.5rem;
              }

              &.discounted-price {
                color: #e53e3e;
                font-size: 1.4rem;
                margin-top: 0.3rem;
              }
            }
          }

          .book-now-btn {
            padding: 0.8rem 1.5rem;
            border: none;
            border-radius: 50px;
            background: linear-gradient(135deg, #4361ee, #3a0ca3);
            color: white;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 5px 15px rgba(67, 97, 238, 0.3);

            &:hover {
              animation: ${pulse} 0.5s ease;
            }
          }
        }
      }
    }
  }

  .see-more {
    text-align: center;
    margin-top: 3rem;

    .see-more-btn {
      padding: 1rem 2.5rem;
      border: 2px solid #4361ee;
      border-radius: 50px;
      background: transparent;
      color: #4361ee;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;

      .arrow {
        transition: transform 0.3s ease;
      }

      &:hover {
        background: rgba(67, 97, 238, 0.1);
        transform: translateY(-2px);

        .arrow {
          transform: translateX(5px);
        }
      }
    }
  }

  @media screen and (max-width: 1024px) {
    padding: 4rem 1.5rem;

    .section-header {
      .section-title {
        font-size: 2.4rem;
      }
    }

    .destinations {
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    }
  }

  @media screen and (max-width: 768px) {
    padding: 3rem 1rem;

    .section-header {
      .section-title {
        font-size: 2rem;
      }
      .section-subtitle {
        font-size: 1rem;
      }
    }

    .packages {
      .tabs {
        li {
          padding: 0.8rem 1.5rem;
          font-size: 0.9rem;
        }
      }
    }

    .destinations {
      grid-template-columns: 1fr;
    }
  }

  @media screen and (max-width: 480px) {
    .packages {
      .tabs {
        width: 100%;
        justify-content: space-between;

        li {
          padding: 0.8rem 1rem;
          flex: 1;
          justify-content: center;
        }
      }
    }
  }
`;