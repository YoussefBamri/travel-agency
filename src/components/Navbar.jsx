import React, { useState, useEffect, useContext } from "react";
import { useLanguage, languages } from '../context/LanguageContext';
import styled, { keyframes } from "styled-components";
import logo from "../assets/logo.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { VscChromeClose } from "react-icons/vsc";
import { FaUserCircle, FaChevronDown, FaHotel } from "react-icons/fa";
import { RiEarthFill } from "react-icons/ri";
import { BiWorld } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import AuthService from "../api/auth";
import { AccountContext } from '../App';

export default function Navbar() {
  const [navbarState, setNavbarState] = useState(false);
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const { currentLanguage, changeLanguage, translations } = useLanguage();
  const { setShowAccountDetails } = useContext(AccountContext);
  const [loged, setLoged] = useState({log:false, admin:false});

  useEffect(() => {
    const checkLoginStatus = async () => {
      let response = await AuthService.isAuthenticated();
      if (response) {
        response = await AuthService.isAdmin();
        if (response) {
          setLoged({log:true, admin:true});
        } else {
          setLoged({log:true, admin:false});
        }
      } else {
        setLoged({log:false, admin:false});
      }
    }
    checkLoginStatus();
  }, []);

  useEffect(() => {

    
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (menu) => {
    setDropdownOpen(dropdownOpen === menu ? null : menu);
  };



  return (
    <>
      <Nav scrolled={scrolled}>
        <div className="brand-container">
          <div className="brand">
            <img src={logo} alt="Travelo Logo" className="logo-img" />
            <div className="logo-text">
              <span>TRAVELO</span>
              <small>Where Dreams Take Flight</small>
            </div>
          </div>
          <div className="toggle" onClick={() => setNavbarState(!navbarState)}>
            {navbarState ? (
              <VscChromeClose className="close-icon" />
            ) : (
              <GiHamburgerMenu className="menu-icon" />
            )}
          </div>
        </div>

        <div className="nav-content">
          <div className="main-menu">
            <ul>
              <li>
                <a href="/#home" className="active">
                  Home
                </a>
              </li>
              <li>
                <a href="/promos">
                  <span className="promo-badge sale-badge">Hot</span> {translations[currentLanguage.code].promos}
                </a>
              </li>
              <li>
                <a href="/avis">
                   Reviews
                </a>
              </li>
              <li>
                <a href="/hotels">
                  <FaHotel /> Hôtels
                </a>
              </li>
              {loged.admin && (
                <li>
                  <a href="/admin-dashboard">
                    Dashboard Admin
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="nav-actions">

            <div className="action-buttons">
              <div 
                className="language-selector"
                onClick={() => toggleDropdown('language')}
              >
                <BiWorld className="world-icon" />
                <span>{currentLanguage.label}</span>
                {dropdownOpen === 'language' && (
                  <div className="language-dropdown">
                    {Object.values(languages).map((lang) => (
                      <a
                        key={lang.code}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          changeLanguage(lang.code);
                          setDropdownOpen(null);
                        }}
                      >
                        {lang.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <button 
                className="connect-btn" 
                onClick={() => {
                  if (loged.log) {
                    setShowAccountDetails(true);
                  } else {
                    navigate("/connect");
                  }
                }}
              >
                <FaUserCircle className="user-icon" />
                {loged.log ? <span>Mon Compte</span> : <span>Login</span>}
              </button>
              {loged.log && (
                <button 
                  className="logout-btn" 
                  onClick={() => {
                    AuthService.logout();
                    setLoged({log:false, admin:false});
                    navigate('/');
                  }}
                >
                  <span>Logout</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </Nav>

      <MobileNav state={navbarState}>
        <div className="mobile-header">

          <div className="mobile-actions">
            <div className="user-menu">
              <FaUserCircle className="user-icon" />
              {!loged.log ? (
                <span onClick={() => navigate("/login")}>Connexion</span>
              ) : (
                <span onClick={() => setShowAccountDetails(true)}>Mon Compte</span>
              )}
            </div>
          </div>
        </div>
        <ul>
          <li>
            <a href="/#home" onClick={() => setNavbarState(false)}>
              Home
            </a>
          </li>
          <li className="mobile-dropdown">
            <div className="dropdown-header" onClick={() => toggleDropdown('mobile-destinations')}>
              Destinations <FaChevronDown className={`dropdown-icon ${dropdownOpen === 'mobile-destinations' ? 'open' : ''}`} />
            </div>
            {dropdownOpen === 'mobile-destinations' && (
              <div className="mobile-dropdown-menu">
                <a href="/destinations/paris">Paris</a>
                <a href="/destinations/tokyo">Tokyo</a>
                <a href="/destinations/new-york">New York</a>
                <a href="/destinations/bali">Bali</a>
              </div>
            )}
          </li>
          <li className="mobile-dropdown">
            <div className="dropdown-header" onClick={() => toggleDropdown('mobile-experiences')}>
              Experiences <FaChevronDown className={`dropdown-icon ${dropdownOpen === 'mobile-experiences' ? 'open' : ''}`} />
            </div>
            {dropdownOpen === 'mobile-experiences' && (
              <div className="mobile-dropdown-menu">
                <a href="/experiences/luxury">Luxury Escapes</a>
                <a href="/experiences/adventure">Adventure Tours</a>
                <a href="/experiences/culinary">Culinary Journeys</a>
              </div>                                                                                           
            )}
          </li>
          <li>
            <a href="/promos" onClick={() => setNavbarState(false)}>
              <span className="promo-badge">Exclusive</span> Offers
            </a>
          </li>
          <li>
            <a href="/avis-formulaire" onClick={() => setNavbarState(false)}>
              <span className="promo-badge">Exclusive</span> Avis
            </a>
          </li>
          <li><br /><br />
            <a href="/about" onClick={() => setNavbarState(false)}>
              About Us
            </a>
          </li>
        </ul>
        <button className="mobile-connect-btn" onClick={() => {
          setNavbarState(false);
          navigate('/connect');
        }}>
          <FaUserCircle className="user-icon" />
          Sign In
        </button>
      </MobileNav>
    </>
  );
}

const slideIn = keyframes`
  from {
    transform: translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 5%;
  z-index: 1000;
  background-color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  height: 80px;

  .brand-container {
    display: flex;
    align-items: center;
    z-index: 1001;

    .brand {
      display: flex;
      align-items: center;
      gap: 1rem;
      cursor: pointer;
      transition: transform 0.3s ease;

      &:hover {
        transform: scale(1.02);
      }

      .logo-img {
        height: 42px;
        width: auto;
        filter: none;
      }

      .logo-text {
        display: flex;
        flex-direction: column;
        line-height: 1.2;

        span {
          font-size: 1.6rem;
          font-weight: 800;
          color: #03045e;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-family: 'Montserrat', sans-serif;
        }

        small {
          font-size: 0.7rem;
          color: #4361ee;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-weight: 500;
        }
      }
    }

    .toggle {
      display: none;
      margin-left: 2rem;
      cursor: pointer;
      transition: all 0.3s ease;

      .menu-icon {
        color: #03045e;
        font-size: 1.8rem;
      }

      .close-icon {
        color: #03045e;
        font-size: 1.8rem;
      }

      &:hover {
        opacity: 0.8;
      }
    }
  }

  .nav-content {
    display: flex;
    align-items: center;
    gap: 3rem;

    .main-menu {
      ul {
        display: flex;
        gap: 1.5rem;
        list-style: none;

        li {
          position: relative;
          padding: 0.5rem 0;

          a {
            text-decoration: none;
            color: #03045e;
            font-size: 1rem;
            font-weight: 600;
            letter-spacing: 0.5px;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 0.3rem;
            position: relative;

            .promo-badge {
              background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%);
              color: #fff;
              padding: 0.2rem 0.5rem;
              border-radius: 20px;
              font-size: 0.7rem;
              font-weight: 700;
              margin-right: 0.5rem;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            }

            .hot-badge {
              background: linear-gradient(135deg, #ff6b6b 0%, #d90429 100%);
              color: #fff;
              padding: 0.2rem 0.5rem;
              border-radius: 20px;
              font-size: 0.7rem;
              font-weight: 700;
              margin-right: 0.5rem;
              box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
            }

            .sale-badge {
              background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
              color: #fff;
              padding: 0.2rem 0.5rem;
              border-radius: 20px;
              font-size: 0.7rem;
              font-weight: 700;
              margin-right: 0.5rem;
              box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
            }

            &:hover {
              color: #4361ee;
            }

            &.active {
              color: #4361ee;

              &::after {
                content: '';
                position: absolute;
                bottom: -5px;
                left: 0;
                width: 100%;
                height: 2px;
                background: linear-gradient(90deg, #4361ee, #3a0ca3);
                border-radius: 2px;
              }
            }
          }

          &.dropdown {
            .dropdown-icon {
              font-size: 0.8rem;
              transition: transform 0.3s ease;
            }

            &:hover .dropdown-icon {
              transform: rotate(180deg);
            }
          }

          .dropdown-menu {
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            background: white;
            border-radius: 12px;
            padding: 1.5rem;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
            display: flex;
            gap: 2rem;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 100;
            min-width: 600px;

            .dropdown-column {
              flex: 1;

              h4 {
                color: #03045e;
                margin-bottom: 1rem;
                padding-bottom: 0.5rem;
                border-bottom: 1px solid #eee;
                font-size: 0.9rem;
                text-transform: uppercase;
                letter-spacing: 1px;
              }

              a {
                display: block;
                color: #555;
                padding: 0.5rem 0;
                font-weight: 500;
                font-size: 0.95rem;
                transition: all 0.2s ease;

                &:hover {
                  color: #4361ee;
                  padding-left: 0.5rem;
                }
              }
            }
          }

          &:hover .dropdown-menu {
            opacity: 1;
            visibility: visible;
            top: calc(100% + 10px);
          }
        }
      }
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1.5rem;


      .action-buttons {
        display: flex;
        align-items: center;
        gap: 1rem;

        .language-selector {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          padding: 0.5rem 0.8rem;
          border-radius: 50px;
          background: rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;

          .world-icon {
            color: #555;
            font-size: 1rem;
          }

          span {
            color: #333;
            font-size: 0.85rem;
            font-weight: 600;
          }

          &:hover {
            background: ${({ scrolled }) => 
              scrolled 
                ? 'rgba(0, 0, 0, 0.1)' 
                : 'rgba(255, 255, 255, 0.2)'};
          }

          .language-dropdown {
            position: absolute;
            top: 100%;
            right: 0;
            background: white;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
            padding: 1rem;
            min-width: 150px;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 100;

            a {
              display: block;
              color: #555;
              padding: 0.5rem 1rem;
              border-radius: 6px;
              font-size: 0.9rem;
              transition: all 0.2s ease;

              &:hover {
                background: rgba(67, 97, 238, 0.1);
                color: #4361ee;
              }
            }
          }

          &:hover .language-dropdown {
            opacity: 1;
            visibility: visible;
            top: calc(100% + 10px);
          }
        }

        .connect-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.8rem 1.5rem;
          border-radius: 50px;
          border: none;
          background: linear-gradient(135deg, #4361ee, #3a0ca3);
          color: white;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(67, 97, 238, 0.3);

          .user-icon {
            font-size: 1.1rem;
          }

          &:hover {
            background: linear-gradient(135deg, #3a0ca3, #4361ee);
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(67, 97, 238, 0.4);
          }

          &:active {
            transform: translateY(0);
          }
        }

        .logout-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.8rem 1.5rem;
          border-radius: 50px;
          border: none;
          background: linear-gradient(135deg, #ff6b6b, #d90429);
          color: white;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);

          &:hover {
            background: linear-gradient(135deg, #d90429, #ff6b6b);
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(255, 107, 107, 0.4);
          }

          &:active {
            transform: translateY(0);
          }
        }
      }
    }
  }

  @media screen and (max-width: 1200px) {
    padding: 1.5rem 3vw;

    .nav-content {
      gap: 1.5rem;

      .main-menu ul {
        gap: 1rem;
      }
    }
  }

  @media screen and (max-width: 1024px) {
    .nav-content {
      display: none;
    }

    .brand-container .toggle {
      display: block;
    }
  }

  @media screen and (max-width: 768px) {
    padding: 1rem 4vw;

    .brand .logo-text span {
      font-size: 1.4rem;
    }
  }
`;

const MobileNav = styled.div`
  position: fixed;
  top: 80px;
  left: 0;
  right: 0;
  bottom: 0;
  background: white;
  z-index: 999;
  display: ${({ state }) => (state ? "flex" : "none")};
  flex-direction: column;
  padding: 2rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  .mobile-header {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid #eee;

    .mobile-search {
      position: relative;

      .search-icon {
        position: absolute;
        left: 15px;
        top: 50%;
        transform: translateY(-50%);
        color: #777;
      }

      input {
        width: 100%;
        padding: 1rem 1rem 1rem 3rem;
        border-radius: 50px;
        border: 1px solid #ddd;
        font-size: 1rem;

        &:focus {
          outline: none;
          border-color: #4361ee;
        }
      }
    }

    .mobile-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .language-selector {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: 50px;
        background: #f5f5f5;
        color: #333;

        .world-icon {
          font-size: 1rem;
        }

        span {
          font-size: 0.9rem;
          font-weight: 600;
        }
      }
    }
  }

  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 2rem;

    li {
      a {
        display: block;
        padding: 1.2rem 1rem;
        text-decoration: none;
        color: #333;
        font-size: 1.1rem;
        font-weight: 600;
        border-radius: 8px;
        transition: all 0.2s ease;

        .promo-badge {
          background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%);
          color: #fff;
          padding: 0.2rem 0.5rem;
          border-radius: 20px;
          font-size: 0.7rem;
          font-weight: 700;
          margin-right: 0.5rem;
        }

        &:hover {
          background: #f5f5f5;
        }
      }

      &.mobile-dropdown {
        .dropdown-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.2rem 1rem;
          cursor: pointer;
          color: #333;
          font-size: 1.1rem;
          font-weight: 600;

          .dropdown-icon {
            transition: transform 0.3s ease;

            &.open {
              transform: rotate(180deg);
            }
          }
        }

        .mobile-dropdown-menu {
          display: flex;
          flex-direction: column;
          padding-left: 1.5rem;
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.3s ease;

          a {
            padding: 0.8rem 1rem;
            font-size: 1rem;
            font-weight: 500;
            color: #555;

            &:hover {
              color: #4361ee;
            }
          }

          &.open {
            max-height: 500px;
          }
        }

        &.open .mobile-dropdown-menu {
          max-height: 500px;
        }
      }
    }
  }

  .mobile-connect-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.8rem;
    width: 100%;
    padding: 1.2rem;
    border-radius: 50px;
    border: none;
    background: linear-gradient(135deg, #4361ee, #3a0ca3);
    color: white;
    font-size: 1rem;
    font-weight: 600;
    margin-top: auto;
    cursor: pointer;
    transition: all 0.3s ease;

    .user-icon {
      font-size: 1.2rem;
    }

    &:hover {
      background: linear-gradient(135deg, #3a0ca3, #4361ee);
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(67, 97, 238, 0.3);
    }
  }

  @media screen and (min-width: 1025px) {
    display: none;
  }
`;