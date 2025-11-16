import React, { useEffect, useCallback } from "react";
import { useLocation, useNavigate ,useParams } from "react-router-dom";
import styled from "styled-components";
import GetImage from "../api/getImage";
import AuthService from "../api/auth";
import UserService from "../api/user";

export default function RegistrationForm() {
  const navigate = useNavigate();
  const location = useLocation();


  const [destination, setDestination] = React.useState("");
  const [details, setDetails] = React.useState({});

  

  useEffect(() => {
    console.log(location.state);
      // Populate form with existing trip data when component mounts
      if (location.state ) {
        const hot = location.state.hotel || location.state.trip;
        hot.price = String (hot.price);
        setDetails(hot);
        setDestination(hot.destination.name);
      }
    }, [location.state]); 
  
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    preferences: "",
    country: "",
    travelers: 1,
    paymentMethod: "credit",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    cardPassword: "",
    totalAmount: 0,
    terms: false
  });

  // Fonction pour extraire le montant numérique du prix avec deux décimales
  const extractAmount = useCallback((priceStr) => {
    if (!priceStr) return 0;
    const match = priceStr.match(/(\d+[,.]?\d*)/);
    return match ? parseFloat(match[0].replace(',', '')).toFixed(2) : "0.00";
  }, []);
  

  // Fonction pour calculer le total
  const calculateTotal = useCallback((travelers, priceStr) => {
    const amount = extractAmount(priceStr);
    return travelers * amount;
  }, [extractAmount]);

  // Formatage du montant avec la devise originale
  const formatAmount = useCallback((priceStr, amount) => {
    if (!priceStr) return "0";
    return priceStr.replace(/\d+[,.]?\d*/, amount.toString());
  }, []);

  useEffect(() => {
    // Initialiser le montant total au chargement
    const initialTotal = calculateTotal(formData.travelers, details.price);
    setFormData(prev => ({
      ...prev,
      totalAmount: initialTotal
    }));
  }, [details.price, formData.travelers, calculateTotal]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setFormData(prev => {
      const newData = {
        ...prev,
        [name]: type === "checkbox" ? checked : value
      };
      
      // Recalculer le total si le nombre de voyageurs change
      if (name === "travelers") {
        newData.totalAmount = calculateTotal(value, details.price);
      }
      
      return newData;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.terms) {
      alert("Please accept the terms and conditions to proceed.");
      return;
    }
    
    // Valider les informations de paiement
    if (formData.paymentMethod === "credit" && 
        (!formData.cardNumber || !formData.cardExpiry || !formData.cardCvc || !formData.cardPassword)) {
      alert("Please complete all credit card details.");
      return;
    }

    const reserv = {
      trip: details,
      numberOfTravellers: formData.travelers,
    }
    console.log(reserv);

    UserService.bookTrip(reserv).then((response) => {
      if (response.ok) {
        alert("Booking successful!");
        navigate("/");
      } else if(response.status === 403) {
        alert("Session expired. Please log in again.");
        navigate("/connect");
      }else if(response.status === 400) {
        response.text().then((data) => {
          alert(data);
        }
        );
      
      }
    }
    ).catch((error) => {
      console.error("Error booking trip:", error);
      alert("An error occurred while booking. Please try again.");
    });
    
  };

  const handleBack = () => {
    navigate("/");
  };

  return (
    <FormContainer>
      <div className="header-section">
        <h1>Book Your Dream Trip to {destination}</h1>
        <p className="subtitle">Complete the form below to secure your spot</p>
      </div>
      
      <div className="content-wrapper">
        <div className="destination-info">
          <GetImage imageName={details.image} className="destination-image" />
          <div className="trip-details">
            <h2>Trip Details</h2>
            <p>{details.description}</p>
            <div className="detail-item">
              <span className="detail-label">Duration:</span>
              <span className="detail-value">{ (new Date(new Date(details.returnDate) - new Date(details.departDate))).getDate() } Days</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Price:</span>
              {details.discount ? (
                <>
                  <span className="detail-value" style={{ textDecoration: "line-through", color: "black" }}>
                    {details.price}
                  </span>
                  <span className="detail-value highlight">
                    {details.price * (1 - details.discount / 100)}
                  </span>
                </>
              ) : (
                <span className="detail-value highlight">{details.price}</span>
              )}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <h2>Personal Information</h2>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="travelers">Number of Travelers*</label>
              <input
                type="number"
                id="travelers"
                name="travelers"
                value={formData.travelers}
                onChange={handleChange}
                min="1"
                max="20"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="preferences">Special Requests</label>
            <textarea
              id="preferences"
              name="preferences"
              rows="4"
              value={formData.preferences}
              onChange={handleChange}
              placeholder="Dietary restrictions, accessibility needs, room preferences, etc."
            ></textarea>
          </div>

          <div className="payment-section">
            <h3>Payment Details</h3>
            
            <div className="form-group payment-methods">
              <label>Payment Method*</label>
              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="credit"
                    checked={formData.paymentMethod === "credit"}
                    onChange={handleChange}
                    required
                  />
                  <span className="payment-icon">💳</span> Credit Card
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={formData.paymentMethod === "paypal"}
                    onChange={handleChange}
                  />
                  <span className="payment-icon">🔵</span> PayPal
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank"
                    checked={formData.paymentMethod === "bank"}
                    onChange={handleChange}
                  />
                  <span className="payment-icon">🏦</span> Bank Transfer
                </label>
              </div>
            </div>

            {formData.paymentMethod === "credit" && (
              <div className="credit-card-details">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="cardNumber">Card Number*</label>
                    <input
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      required
                      placeholder="1234 5678 9012 3456"
                      pattern="[\d ]{16,19}"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="cardExpiry">Expiry Date*</label>
                    <input
                      type="text"
                      id="cardExpiry"
                      name="cardExpiry"
                      value={formData.cardExpiry}
                      onChange={handleChange}
                      required
                      placeholder="MM/YY"
                      pattern="\d{2}/\d{2}"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="cardCvc">CVC*</label>
                    <input
                      type="text"
                      id="cardCvc"
                      name="cardCvc"
                      value={formData.cardCvc}
                      onChange={handleChange}
                      required
                      placeholder="123"
                      pattern="\d{3,4}"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="cardPassword">Card Password*</label>
                    <input
                      type="password"
                      id="cardPassword"
                      name="cardPassword"
                      value={formData.cardPassword}
                      onChange={handleChange}
                      required
                      placeholder="••••"
                      minLength="4"
                      maxLength="6"
                    />
                    <small className="hint">(4-6 digits)</small>
                  </div>
                </div>
              </div>
            )}
            { formData.paymentMethod === "paypal" && (
              <div className="form-group">
                <label htmlFor="paypalEmail">PayPal Email*</label>
                <input
                  type="email"
                  id="paypalEmail"
                  name="paypalEmail"
                  value={formData.paypalEmail}
                  onChange={handleChange}
                  required
                  placeholder=""
                  pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                />
                <small className="hint">(Enter your PayPal email address)</small>
              </div>
            )
                  } 
            
            <div className="amount-summary">
              <div className="summary-item">
                <span>Trip Price:</span>
                <span>{details.price}</span>
              </div>
              <div className="summary-item">
                <span>Number of Travelers:</span>
                <span>{formData.travelers}</span>
              </div>
              <div className="summary-item">
                <span>Discount Rate:</span>
                <span>{details.discount}%</span>
              </div>
              <div className="summary-item total">
                <span>Total Amount (After Discount):</span>
                <span>{formatAmount(details.price, formData.totalAmount * (1 - details.discount / 100))}</span>
              </div>
            </div>
          </div>

          <div className="form-group terms">
            <label className="terms-label">
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                required
              />
              <span>I agree to the <a href="/terms" target="_blank" rel="noopener noreferrer">terms and conditions</a> and <a href="/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>*</span>
            </label>
          </div>

          <div className="buttons">
            <button type="submit" className="submit-button">
              Complete Booking
            </button>
            <button type="button" className="back-button" onClick={handleBack}>
              Back to Destinations
            </button>
          </div>
        </form>
      </div>
    </FormContainer>
  );
}
const FormContainer = styled.div`
  padding: 3rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
  font-family: 'Montserrat', sans-serif;
  color: #2d3748;
  background: linear-gradient(135deg, #f8f9ff 0%, #e6f0ff 100%);
  min-height: 100vh;

  .header-section {
    text-align: center;
    margin-bottom: 3rem;
    
    h1 {
      font-size: 2.5rem;
      color: #2c3e50;
      margin-bottom: 0.5rem;
      font-weight: 700;
      background: linear-gradient(135deg, #006994 0%, #4a148c 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      letter-spacing: -0.5px;
    }
    
    .subtitle {
      font-size: 1.2rem;
      color: #718096;
      font-weight: 500;
    }
  }

  .content-wrapper {
    display: flex;
    gap: 3rem;
    align-items: flex-start;
    
    @media (max-width: 1024px) {
      flex-direction: column;
    }
  }

  .destination-info {
    flex: 1;
    background: white;
    border-radius: 16px;
    padding: 2rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
    position: sticky;
    top: 2rem;
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
    }
    
    .destination-image {
      width: 100%;
      height: 300px;
      object-fit: cover;
      border-radius: 12px;
      margin-bottom: 2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    
    .trip-details {
      h2 {
        font-size: 1.6rem;
        color: #2c3e50;
        margin-bottom: 1.5rem;
        padding-bottom: 0.75rem;
        border-bottom: 2px solid #006994;
        position: relative;
        
        &::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 50px;
          height: 2px;
          background: #4a148c;
        }
      }
      
      p {
        font-size: 1.05rem;
        color: #4a5568;
        line-height: 1.7;
        margin-bottom: 2rem;
      }
      
      .detail-item {
        margin-bottom: 1.25rem;
        display: flex;
        align-items: flex-start;
        
        .detail-label {
          font-weight: 600;
          color: #006994;
          min-width: 120px;
          font-size: 0.95rem;
        }
        
        .detail-value {
          color: #4a5568;
          flex: 1;
          font-size: 0.95rem;
          
          &.highlight {
            color: #e53e3e;
            font-weight: 700;
            font-size: 1.1rem;
          }
        }
      }
      
      .highlights-list {
        list-style: none;
        padding: 0;
        margin: 0;
        
        li {
          margin-bottom: 0.75rem;
          display: flex;
          align-items: center;
          padding: 0.5rem 0;
          border-bottom: 1px dashed #e2e8f0;
          
          &:last-child {
            border-bottom: none;
          }
          
          .icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 24px;
            height: 24px;
            background: #006994;
            color: white;
            border-radius: 50%;
            margin-right: 0.75rem;
            font-size: 0.8rem;
          }
        }
      }
    }
  }

  form {
    flex: 1.5;
    background: white;
    border-radius: 16px;
    padding: 2.5rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
    }
    
    h2 {
      font-size: 1.6rem;
      color: #2c3e50;
      margin-bottom: 1.5rem;
      padding-bottom: 0.75rem;
      border-bottom: 2px solid #006994;
      position: relative;
      
      &::after {
        content: '';
        position: absolute;
        bottom: -2px;
        left: 0;
        width: 50px;
        height: 2px;
        background: #4a148c;
      }
    }
    
    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
      
      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
    }
    
    .form-group {
      margin-bottom: 1.75rem;
      position: relative;
      
      label {
        display: block;
        font-weight: 600;
        color: #006994;
        margin-bottom: 0.75rem;
        font-size: 0.95rem;
      }
      
      input, select, textarea {
        width: 100%;
        padding: 1rem 1.25rem;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        font-size: 1rem;
        transition: all 0.3s ease;
        background-color: #f8fafc;
        
        &:focus {
          border-color: #006994;
          box-shadow: 0 0 0 3px rgba(0, 105, 148, 0.2);
          outline: none;
          background-color: white;
        }
        
        &::placeholder {
          color: #a0aec0;
          opacity: 0.8;
        }
      }
      
      textarea {
        resize: vertical;
        min-height: 120px;
      }
      
      &.payment-methods {
        .payment-options {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          
          .payment-option {
            display: flex;
            align-items: center;
            padding: 1rem 1.5rem;
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.3s ease;
            background: #f8fafc;
            flex: 1;
            min-width: 120px;
            
            &:hover {
              border-color: #006994;
              background: white;
            }
            
            input {
              width: auto;
              margin-right: 0.75rem;
            }
            
            .payment-icon {
              margin-right: 0.75rem;
              font-size: 1.2rem;
            }
          }
        }
      }
      
      &.terms {
        margin-top: 2rem;
        padding: 1rem;
        background: #f8fafc;
        border-radius: 10px;
        
        .terms-label {
          display: flex;
          align-items: center;
          cursor: pointer;
          font-size: 0.95rem;
          
          input {
            width: auto;
            margin-right: 0.75rem;
          }
          
          a {
            color: #006994;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.2s;
            
            &:hover {
              color: #4a148c;
              text-decoration: underline;
            }
          }
        }
      }
      
      .hint {
        display: block;
        font-size: 0.8rem;
        color: #718096;
        margin-top: 0.5rem;
      }
    }
    
    .payment-section {
      margin-top: 2.5rem;
      padding-top: 2rem;
      border-top: 1px solid #e2e8f0;
      
      h3 {
        font-size: 1.4rem;
        color: #2c3e50;
        margin-bottom: 1.5rem;
      }
      
      .credit-card-details {
        margin-top: 1.5rem;
        padding: 1.5rem;
        background: #f8fafc;
        border-radius: 10px;
      }
      
      .amount-summary {
        margin-top: 2rem;
        padding: 1.5rem;
        background: #f8fafc;
        border-radius: 10px;
        
        .summary-item {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px dashed #e2e8f0;
          
          &:last-child {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
          }
          
          &.total {
            font-weight: 700;
            font-size: 1.1rem;
            color: #2c3e50;
          }
        }
      }
    }
    
    .buttons {
      display: flex;
      gap: 1.5rem;
      margin-top: 3rem;
      
      @media (max-width: 600px) {
        flex-direction: column;
      }
      
      button {
        flex: 1;
        padding: 1.25rem;
        border: none;
        border-radius: 10px;
        font-size: 1.1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        
        &:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }
        
        &:active {
          transform: translateY(0);
        }
      }
      
      .submit-button {
        background: linear-gradient(135deg, #006994 0%, #4a148c 100%);
        color: white;
        
        &:hover {
          background: linear-gradient(135deg, #005a82 0%, #3c0d70 100%);
        }
      }
      
      .back-button {
        background: white;
        color: #006994;
        border: 2px solid #006994;
        
        &:hover {
          background: #f0f7ff;
        }
      }
    }
  }
`;