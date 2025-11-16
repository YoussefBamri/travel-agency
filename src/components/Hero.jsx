import React, { useState } from "react";
import { useLanguage } from '../context/LanguageContext';
import styled, { keyframes } from "styled-components";
import homeImage from "../assets/hero.png";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaChevronDown } from "react-icons/fa";
import { BiWorld } from "react-icons/bi";

export default function Hero({ onSearch }) {
  const { currentLanguage, translations } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [activeField, setActiveField] = useState(null);
  const navigate = useNavigate();

  const handleSearch = () => {
      navigate(`/hotels?location=${encodeURIComponent(searchQuery)}&checkIn=${checkIn}&checkOut=${checkOut}`);
    
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
  };

  return (
    <Section id="hero">
      <div className="background">
        <img src={homeImage} alt="Beautiful travel destination" />
        <div className="overlay"></div>
      </div>
      <div className="content">
        <div className="title">
          <h1>{translations[currentLanguage.code].heroTitle}</h1>
          <h2>{translations[currentLanguage.code].heroSubtitle}</h2>
          <p>{translations[currentLanguage.code].heroDescription}</p>
        </div>
        
        <div className="search-container">
          <div className="search-form">
            <div className="input-group">
              <FaMapMarkerAlt className="input-icon" />
              <div className="input-wrapper">
                <label>{translations[currentLanguage.code].destination}</label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleInputChange}
                  placeholder={translations[currentLanguage.code].searchPlaceholder}
                  onFocus={() => setActiveField('destination')}
                />
              </div>
            </div>

            <div className="input-group">
              <FaCalendarAlt className="input-icon" />
              <div className="input-wrapper">
                <label>{translations[currentLanguage.code].checkIn}</label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={e => setCheckIn(e.target.value)}
                  onFocus={() => setActiveField('checkin')}
                />
              </div>
            </div>

            <div className="input-group">
              <FaCalendarAlt className="input-icon" />
              <div className="input-wrapper">
                <label>{translations[currentLanguage.code].checkOut}</label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={e => setCheckOut(e.target.value)}
                  onFocus={() => setActiveField('checkout')}
                />
              </div>
            </div>

            <button onClick={handleSearch}>
              <FaSearch className="search-icon" />
              <span>{translations[currentLanguage.code].searchButton}</span>
              <div className="button-overlay"></div>
            </button>
          </div>

        </div>
      </div>
    </Section>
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
    box-shadow: 0 0 0 0 rgba(67, 97, 238, 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(67, 97, 238, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(67, 97, 238, 0);
  }
`;

const Section = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 800px;
  overflow: hidden;

  .background {
    height: 100%;
    position: relative;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.6);
    }
    
    .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        135deg,
        rgba(3, 4, 94, 0.3) 0%,
        rgba(2, 62, 138, 0.2) 50%,
        rgba(0, 119, 182, 0.1) 100%
      );
    }
  }

  .content {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 3;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 0 2rem;
    color: white;

    .title {
      max-width: 1200px;
      margin-bottom: 4rem;
      animation: ${fadeIn} 1s ease-out;

      h1 {
        font-size: 5rem;
        letter-spacing: 0.3rem;
        margin-bottom: 1.5rem;
        font-weight: 800;
        text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.8);
        background: linear-gradient(to right, #fff, #c9d6ff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        line-height: 1.1;
      }

      h2 {
        font-size: 2.2rem;
        font-weight: 300;
        margin-bottom: 2.5rem;
        text-shadow: 1px 1px 5px rgba(0, 0, 0, 0.7);
        letter-spacing: 1px;
      }

      p {
        font-size: 1.3rem;
        line-height: 1.7;
        max-width: 800px;
        margin: 0 auto;
        text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.7);
        letter-spacing: 0.5px;
      }
    }

    .search-container {
      width: 100%;
      max-width: 1200px;
      animation: ${fadeIn} 1s ease-out 0.3s forwards;
      opacity: 0;
    }

    .search-form {
      display: flex;
      background-color: rgba(255, 255, 255, 0.95);
      padding: 2rem;
      border-radius: 20px;
      box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
      margin-bottom: 2rem;
      gap: 1.5rem;
      align-items: center;
      position: relative;
      backdrop-filter: blur(5px);
      border: 1px solid rgba(255, 255, 255, 0.2);

      .input-group {
        display: flex;
        align-items: center;
        position: relative;
        flex: 1;
        border-radius: 12px;
        transition: all 0.3s ease;
        background: white;
        padding: 0.5rem;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);

        &.active {
          box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.3);
          animation: ${pulse} 2s infinite;
        }

        .input-icon {
          position: absolute;
          left: 20px;
          color: #4361ee;
          font-size: 1.3rem;
          z-index: 2;
        }

        .input-wrapper {
          display: flex;
          flex-direction: column;
          width: 100%;
          position: relative;

          label {
            position: absolute;
            top: -25px;
            left: 0;
            font-size: 0.9rem;
            color: white;
            font-weight: 600;
            background: #4361ee;
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            z-index: 3;
          }

          input {
            padding: 1.2rem 1.5rem 1.2rem 3.5rem;
            border: none;
            border-radius: 8px;
            font-size: 1.1rem;
            width: 100%;
            background: transparent;
            transition: all 0.3s ease;
            color: #333;
            font-weight: 500;

            &:focus {
              outline: none;
            }

            &::placeholder {
              color: #aaa;
              font-weight: 400;
            }
          }
        }

        .suggestions-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border-radius: 0 0 12px 12px;
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
          z-index: 10;
          overflow: hidden;
          margin-top: 5px;

          .suggestion-item {
            display: flex;
            align-items: center;
            padding: 1rem 1.5rem;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
              background: #f8f9fa;
            }

            .suggestion-icon {
              color: #4361ee;
              margin-right: 1rem;
              font-size: 1.1rem;
            }

            .suggestion-text {
              display: flex;
              flex-direction: column;

              .suggestion-name {
                font-weight: 600;
                color: #333;
                margin-bottom: 0.2rem;
              }

              .suggestion-country {
                font-size: 0.8rem;
                color: #777;
              }
            }
          }
        }
      }

      button {
        position: relative;
        padding: 1.5rem 2.5rem;
        border: none;
        border-radius: 12px;
        background: linear-gradient(135deg, #4361ee, #3a0ca3);
        color: white;
        font-size: 1.1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        overflow: hidden;
        box-shadow: 0 10px 20px rgba(67, 97, 238, 0.3);
        z-index: 1;

        .search-icon {
          font-size: 1.2rem;
        }

        .button-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #3a0ca3, #4361ee);
          opacity: 0;
          transition: all 0.3s ease;
          z-index: -1;
        }

        &:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(67, 97, 238, 0.4);

          .button-overlay {
            opacity: 1;
          }
        }

        &:active {
          transform: translateY(0);
        }
      }
    }

    .popular-tags {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 1.5rem;

      span {
        font-size: 1rem;
        color: rgba(255, 255, 255, 0.9);
        font-weight: 500;
      }

      .tags-container {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
        justify-content: center;
      }

      .destination-tag {
        color: white;
        text-decoration: none;
        font-size: 0.95rem;
        padding: 0.6rem 1.2rem;
        background-color: rgba(255, 255, 255, 0.15);
        border-radius: 50px;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        backdrop-filter: blur(5px);
        border: 1px solid rgba(255, 255, 255, 0.2);

        .tag-icon {
          font-size: 0.8rem;
        }

        &:hover {
          background-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }
      }
    }
  }

  @media screen and (max-width: 1200px) {
    .content {
      .title {
        h1 {
          font-size: 4rem;
        }
        h2 {
          font-size: 1.8rem;
        }
      }

      .search-form {
        padding: 1.5rem;
        gap: 1rem;
      }
    }
  }

  @media screen and (max-width: 992px) {
    min-height: 900px;

    .content {
      padding-top: 8rem;
      justify-content: flex-start;

      .title {
        margin-bottom: 3rem;

        h1 {
          font-size: 3.5rem;
        }
        p {
          font-size: 1.1rem;
          padding: 0 1rem;
        }
      }

      .search-form {
        flex-direction: column;

        .input-group {
          width: 100%;
        }

        button {
          width: 100%;
          justify-content: center;
        }
      }

      .popular-tags {
        flex-direction: column;
        align-items: center;
        gap: 1rem;

        .tags-container {
          justify-content: center;
        }
      }
    }
  }

  @media screen and (max-width: 768px) {
    min-height: 800px;

    .content {
      .title {
        h1 {
          font-size: 2.8rem;
        }
        h2 {
          font-size: 1.5rem;
        }
      }

      .search-form {
        padding: 1.5rem 1rem;

        .input-group {
          .input-wrapper {
            label {
              position: static;
              color: #4361ee;
              background: none;
              padding: 0 0 0.5rem 0;
              font-size: 0.8rem;
            }
          }
        }
      }
    }
  }

  @media screen and (max-width: 576px) {
    min-height: 700px;

    .content {
      .title {
        h1 {
          font-size: 2.2rem;
        }
        h2 {
          font-size: 1.2rem;
        }
        p {
          font-size: 1rem;
        }
      }

      .search-form {
        .input-group {
          .input-icon {
            left: 15px;
          }

          input {
            padding-left: 3rem;
          }
        }
      }

      .popular-tags {
        span {
          font-size: 0.9rem;
        }

        .destination-tag {
          font-size: 0.85rem;
          padding: 0.5rem 1rem;
        }
      }
    }
  }
`;