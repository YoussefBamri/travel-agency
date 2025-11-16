import React from "react";
import { useLocation } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { FaMapMarkerAlt, FaCalendarAlt, FaStar, FaUserFriends, FaRegHeart, FaHeart, FaRegSadTear } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(138, 43, 226, 0.4); }
  70% { box-shadow: 0 0 0 10px rgba(138, 43, 226, 0); }
  100% { box-shadow: 0 0 0 0 rgba(138, 43, 226, 0); }
`;

// Données statiques des hôtels comme dans l'image
const staticHotels = [
  {
    id: 1,
    title: "La Badira",
    destination: { name: "Hammamet – Tunisie" },
    subTitle: "Luxe/Adult Only",
    price: 250,
    currency: "€",
    image: "badira.jpg",
    starRating: 5,
    discounted: false
  },
  {
    id: 2,
    title: "Djerba Plaza Thalasso & Spa",
    destination: { name: "Djerba – Tunisie" },
    subTitle: "Early Booking 2025",
    price: 111,
    currency: "€",
    image: "djerba-plaza.jpg",
    starRating: 4,
    discounted: false
  },
  {
    id: 3,
    title: "Djerba Golf Resort & Spa",
    destination: { name: "Djerba – Tunisie" },
    subTitle: "très agréable - Super Promo",
    price: 174,
    currency: "€",
    image: "djerba-golf.jpg",
    starRating: 4,
    discounted: true,
    discount: 15
  }
];

export default function HotelResults() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <Section>
      <div className="header">
        <h2>Nos sélections exclusives <span className="lieu">en Tunisie</span></h2>
        <div className="search-info">
          <span><FaCalendarAlt /> Dates flexibles</span>
          <span><FaUserFriends /> {staticHotels.length} options de séjour</span>
        </div>
      </div>

      <div className="hotels-list">
        {staticHotels.map((hotel, idx) => (
          <HotelCard key={hotel.id} className="hotel-card" index={idx}>
            <div className="img-wrap">
              <div className="placeholder-img" style={{ backgroundImage: `url(https://via.placeholder.com/400x300?text=${hotel.title.replace(/\s+/g, '+')})` }} />
              <button 
                className="favorite-btn" 
                onClick={() => toggleFavorite(hotel.id)}
                aria-label="Ajouter aux favoris"
              >
                {favorites.includes(hotel.id) ? 
                  <FaHeart className="filled" /> : 
                  <FaRegHeart />}
              </button>
              {hotel.starRating && (
                <div className="rating" title="hotel star rating">
                  <FaStar /> {hotel.starRating}
                </div>
              )}
              {hotel.discounted && (
                <div className="discount" title="Discount available">
                  -{hotel.discount}%
                </div>
              )}
            </div>
            <div className="hotel-info">
              <h3>{hotel.title}</h3>
              <div className="infos-row">
                <span className="loc"><FaMapMarkerAlt /> {hotel.destination.name}</span>
                <span className="price">
                  {hotel.discounted ? (
                    <>
                      <span className="original-price">
                        {hotel.currency}{hotel.price.toLocaleString()}
                      </span>
                      <span className="discounted-price">
                        {hotel.currency}{Math.round(hotel.price * (1 - hotel.discount / 100)).toLocaleString()}
                      </span>
                    </>
                  ) : (
                    <span>{hotel.currency}{hotel.price.toLocaleString()}</span>
                  )}
                </span>
              </div>
              
              <p className="hotel-description">{hotel.subTitle}</p>
              
              <div className="action-buttons">
                <button className="details-btn" onClick={() => navigate(`/hotel/${hotel.id}`)}>
                  Voir détails
                </button>
                <button 
                  className="book-btn" 
                  onClick={() => navigate(`/register/${hotel.id}`, { state: { hotel } })}
                >
                  Réserver
                </button>
              </div>
            </div>
          </HotelCard>
        ))}
      </div>
    </Section>
  );
}

const Section = styled.section`
  min-height: 100vh;
  background: #f5f7fa;
  padding: 3rem 2rem 5rem;
  max-width: 1400px;
  margin: 0 auto;
  font-family: 'Montserrat', sans-serif;

  .header {
    text-align: center;
    margin-bottom: 3.5rem;
    animation: ${fadeIn} 0.6s ease-out;

    h2 {
      font-size: 2.4rem;
      color: #2d3748;
      margin-bottom: 0.8rem;
      font-weight: 700;
      letter-spacing: -0.5px;
      
      .lieu {
        color: #6b46c1;
        font-weight: 700;
        background: linear-gradient(120deg, #7f4ae8 0%, #3b82f6 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
    }

    .search-info {
      display: flex;
      justify-content: center;
      gap: 2.5rem;
      font-size: 1.15rem;
      color: #4a5568;
      font-weight: 500;
      
      svg {
        color: #7f4ae8;
        margin-right: 0.4rem;
        vertical-align: middle;
      }
    }
  }

  .hotels-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2.5rem;
  }
`;

const HotelCard = styled.div`
  background: #fff;
  border-radius: 1.5rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  animation: ${fadeIn} 0.5s ease-out forwards;
  animation-delay: ${props => props.index * 0.1}s;
  opacity: 0;
  position: relative;
  border: 1px solid rgba(0, 0, 0, 0.05);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
  }

  .img-wrap {
    position: relative;
    width: 100%;
    height: 220px;
    overflow: hidden;

    .placeholder-img {
      width: 100%;
      height: 100%;
      background-size: cover;
      background-position: center;
      transition: transform 0.5s ease;
    }

    .rating {
      position: absolute;
      bottom: 15px;
      left: 15px;
      background: rgba(0, 0, 0, 0.7);
      color: #ffd700;
      padding: 0.4rem 0.8rem;
      border-radius: 2rem;
      font-size: 0.95rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 0.3rem;
      z-index: 2;
      
      svg {
        font-size: 0.9rem;
      }
    }

    .favorite-btn {
      position: absolute;
      top: 20px;
      right: 20px;
      background: rgba(255, 255, 255, 0.9);
      border: none;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s;
      z-index: 2;
      
      svg {
        color: #6b46c1;
        font-size: 1.1rem;
      }
      
      .filled {
        color: #e53e3e;
      }
      
      &:hover {
        background: #fff;
        transform: scale(1.1);
        
        svg:not(.filled) {
          color: #e53e3e;
        }
      }
    }

    .discount {
      position: absolute;
      top: 20px;
      right: 60px;
      background: #e53e3e;
      color: #fff;
      padding: 0.4rem 0.8rem;
      border-radius: 2rem;
      font-size: 0.9rem;
      font-weight: 700;
      text-transform: uppercase;
      box-shadow: 0 4px 15px rgba(229, 62, 62, 0.3);
      z-index: 2;
    }
  }

  .hotel-info {
    flex: 1;
    padding: 1.6rem 1.5rem 1.5rem;
    display: flex;
    flex-direction: column;

    h3 {
      margin: 0 0 0.6rem 0;
      color: #2d3748;
      font-size: 1.4rem;
      font-weight: 700;
      line-height: 1.3;
    }

    .infos-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.9rem;
      
      .loc {
        color: #5a1ea1;
        font-size: 1.1rem;
        font-weight: 500;
        display: flex;
        align-items: center;
        
        svg {
          margin-right: 0.4rem;
          font-size: 0.9rem;
        }
      }
      
      .price {
        font-weight: 700;
        color: #8a2be2;
        font-size: 1.3rem;
        letter-spacing: -0.5px;
        text-align: right;

        .original-price {
          text-decoration: line-through;
          color: #a0aec0;
          font-size: 1rem;
          display: block;
        }

        .discounted-price {
          font-weight: 700;
          color: #e53e3e;
          font-size: 1.2rem;
          display: block;
        }
      }
    }

    .hotel-description {
      color: #4a5568;
      margin-bottom: 1.4rem;
      line-height: 1.5;
      font-size: 1rem;
      flex-grow: 1;
      font-style: italic;
    }

    .action-buttons {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      
      button {
        flex: 1;
        border: none;
        border-radius: 0.8rem;
        font-size: 1.05rem;
        font-weight: 600;
        padding: 0.8rem;
        cursor: pointer;
        transition: all 0.3s;
      }
      
      .details-btn {
        background: #fff;
        color: #5a1ea1;
        border: 1px solid #d6bcfa;
        
        &:hover {
          background: #f8f5ff;
          border-color: #9f7aea;
        }
      }
      
      .book-btn {
        background: linear-gradient(135deg, #8a2be2 0%, #5a1ea1 100%);
        color: #fff;
        box-shadow: 0 4px 15px rgba(138, 43, 226, 0.3);
        
        &:hover {
          background: linear-gradient(135deg, #7b1fa2 0%, #4a148c 100%);
          animation: ${pulse} 1s;
        }
      }
    }
  }

  @media screen and (max-width: 768px) {
    .hotels-list {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .img-wrap {
      height: 200px;
    }
  }

  @media screen and (max-width: 480px) {
    .header h2 {
      font-size: 2rem;
    }

    .img-wrap {
      height: 180px;
    }

    .hotel-info {
      padding: 1.3rem 1.2rem 1.2rem;
      
      .action-buttons {
        flex-direction: column;
        
        button {
          width: 100%;
        }
      }
    }
  }
`;