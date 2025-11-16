import React, { useState } from 'react';
import { FaStar, FaRegStar, FaPaperPlane, FaGlobeAmericas, FaCalendarAlt, FaUser, FaEnvelope } from 'react-icons/fa';
import { IoIosSend } from 'react-icons/io';
import { RiHotelFill } from 'react-icons/ri';

const Avis = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    note: 0,
    commentaire: '',
    voyage: '',
    dateVoyage: ''
  });

  const [hoverNote, setHoverNote] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleNoteChange = (note) => {
    setFormData(prevState => ({
      ...prevState,
      note: note
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Avis soumis:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        nom: '',
        email: '',
        note: 0,
        commentaire: '',
        voyage: '',
        dateVoyage: ''
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="review-container">
      <div className="review-card">
        {submitted ? (
          <div className="success-overlay">
            <div className="success-animation">
              <div className="checkmark">✓</div>
              <div className="success-content">
                <h3>Merci pour votre avis!</h3>
                <p>Votre expérience aide d'autres voyageurs à faire les bons choix.</p>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="review-header">
              <div className="travel-icons">
                <div className="icon-circle plane-icon">
                  <FaPaperPlane />
                </div>
                <div className="icon-circle globe-icon">
                  <FaGlobeAmericas />
                </div>
                <div className="icon-circle hotel-icon">
                  <RiHotelFill />
                </div>
              </div>
              <h2>Share Your Journey</h2>
              <p>Your experience matters to our global community of travelers</p>
            </div>

            <form onSubmit={handleSubmit} className="review-form">
              <div className="form-grid">
                <div className="input-group">
                  <div className="input-icon">
                    <FaUser />
                  </div>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                  />
                </div>

                <div className="input-group">
                  <div className="input-icon">
                    <FaEnvelope />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    required
                  />
                </div>

                <div className="input-group">
                  <div className="input-icon">
                    <RiHotelFill />
                  </div>
                  <input
                    type="text"
                    name="voyage"
                    value={formData.voyage}
                    onChange={handleChange}
                    placeholder="Destination"
                    required
                  />
                </div>

                <div className="input-group">
                  <div className="input-icon">
                    <FaCalendarAlt />
                  </div>
                  <input
                    type="date"
                    name="dateVoyage"
                    value={formData.dateVoyage}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="rating-section">
                <label>Your Rating</label>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={star <= (hoverNote || formData.note) ? 'star-filled' : 'star-empty'}
                      onClick={() => handleNoteChange(star)}
                      onMouseEnter={() => setHoverNote(star)}
                      onMouseLeave={() => setHoverNote(0)}
                    >
                      {star <= (hoverNote || formData.note) ? <FaStar /> : <FaRegStar />}
                    </span>
                  ))}
                </div>
                <span className="rating-text">
                  {formData.note === 0 ? 'Select your rating' : `You rated ${formData.note} star${formData.note > 1 ? 's' : ''}`}
                </span>
              </div>

              <div className="textarea-group">
                <textarea
                  name="commentaire"
                  value={formData.commentaire}
                  onChange={handleChange}
                  placeholder="Tell us about your experience... What made your trip special? Any recommendations for future travelers?"
                  required
                ></textarea>
              </div>

              <div className="form-footer">
                <button type="submit" className="submit-button">
                  <span>Share Your Experience</span>
                  <IoIosSend className="send-icon" />
                </button>
                <p className="privacy-notice">
                  By submitting, you agree to our <a href="#">Privacy Policy</a>. Your review may be displayed on our global platform.
                </p>
              </div>
            </form>
          </>
        )}
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;700&display=swap');
        
        .review-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 2rem;
          background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
          font-family: 'Poppins', sans-serif;
        }

        .review-card {
          width: 100%;
          max-width: 800px;
          background: white;
          border-radius: 20px;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.12);
          overflow: hidden;
          position: relative;
          z-index: 1;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .review-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 8px;
          background: linear-gradient(90deg, #6a11cb 0%, #2575fc 100%);
        }

        .review-header {
          padding: 2.5rem 3rem 1.5rem;
          text-align: center;
          position: relative;
        }

        .travel-icons {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .icon-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          color: white;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .icon-circle:hover {
          transform: translateY(-5px) scale(1.1);
        }

        .plane-icon {
          background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%);
        }

        .globe-icon {
          background: linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%);
        }

        .hotel-icon {
          background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
        }

        .review-header h2 {
          font-family: 'Playfair Display', serif;
          font-size: 2.2rem;
          color: #2c3e50;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }

        .review-header p {
          color: #7f8c8d;
          font-size: 1rem;
          max-width: 80%;
          margin: 0 auto;
          line-height: 1.6;
        }

        .review-form {
          padding: 0 3rem 3rem;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .input-group {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #7f8c8d;
          font-size: 1rem;
        }

        .input-group input {
          width: 100%;
          padding: 1rem 1rem 1rem 3rem;
          border: 1px solid #e0e6ed;
          border-radius: 10px;
          font-size: 0.95rem;
          font-family: 'Poppins', sans-serif;
          transition: all 0.3s ease;
          background-color: #f8fafc;
        }

        .input-group input:focus {
          outline: none;
          border-color: #6a11cb;
          box-shadow: 0 0 0 3px rgba(106, 17, 203, 0.1);
          background-color: white;
        }

        .input-group input::placeholder {
          color: #bdc3c7;
        }

        .rating-section {
          text-align: center;
          margin: 2.5rem 0;
        }

        .rating-section label {
          display: block;
          margin-bottom: 0.75rem;
          font-weight: 600;
          color: #34495e;
          font-size: 0.95rem;
        }

        .star-rating {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .star-rating span {
          cursor: pointer;
          font-size: 2rem;
          transition: all 0.2s ease;
        }

        .star-filled {
          color: #FFD700;
          transform: scale(1);
        }

        .star-empty {
          color: #e0e0e0;
        }

        .star-rating span:hover {
          transform: scale(1.2);
        }

        .rating-text {
          display: block;
          font-size: 0.9rem;
          color: #7f8c8d;
          font-weight: 500;
        }

        .textarea-group textarea {
          width: 100%;
          padding: 1.5rem;
          border: 1px solid #e0e6ed;
          border-radius: 10px;
          font-size: 0.95rem;
          font-family: 'Poppins', sans-serif;
          min-height: 150px;
          line-height: 1.6;
          transition: all 0.3s ease;
          background-color: #f8fafc;
          resize: vertical;
        }

        .textarea-group textarea:focus {
          outline: none;
          border-color: #6a11cb;
          box-shadow: 0 0 0 3px rgba(106, 17, 203, 0.1);
          background-color: white;
        }

        .textarea-group textarea::placeholder {
          color: #bdc3c7;
        }

        .form-footer {
          margin-top: 2.5rem;
          text-align: center;
        }

        .submit-button {
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          color: white;
          border: none;
          padding: 1.1rem 2.5rem;
          border-radius: 50px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          transition: all 0.4s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.8rem;
          box-shadow: 0 10px 20px rgba(106, 17, 203, 0.2);
          position: relative;
          overflow: hidden;
        }

        .submit-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(106, 17, 203, 0.3);
        }

        .submit-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: 0.5s;
        }

        .submit-button:hover::before {
          left: 100%;
        }

        .send-icon {
          transition: all 0.3s ease;
        }

        .submit-button:hover .send-icon {
          transform: translateX(5px);
        }

        .privacy-notice {
          margin-top: 1.5rem;
          font-size: 0.8rem;
          color: #7f8c8d;
          line-height: 1.6;
        }

        .privacy-notice a {
          color: #6a11cb;
          text-decoration: none;
          font-weight: 500;
        }

        .privacy-notice a:hover {
          text-decoration: underline;
        }

        .success-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: white;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 10;
          padding: 2rem;
        }

        .success-animation {
          text-align: center;
        }

        .checkmark {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
          color: white;
          font-size: 3rem;
          font-weight: bold;
          margin-bottom: 1.5rem;
          box-shadow: 0 10px 25px rgba(46, 204, 113, 0.3);
          animation: bounce 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .success-content h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .success-content p {
          color: #7f8c8d;
          font-size: 1rem;
          max-width: 80%;
          margin: 0 auto;
          line-height: 1.6;
        }

        @keyframes bounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }

        @media (max-width: 768px) {
          .review-container {
            padding: 1rem;
          }
          
          .form-grid {
            grid-template-columns: 1fr;
          }
          
          .review-header h2 {
            font-size: 1.8rem;
          }
          
          .review-header p {
            max-width: 100%;
          }
          
          .review-form {
            padding: 0 1.5rem 2rem;
          }
          
          .travel-icons {
            gap: 1rem;
          }
          
          .icon-circle {
            width: 50px;
            height: 50px;
            font-size: 1.2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Avis;