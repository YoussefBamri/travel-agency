import React from "react";
import styled from "styled-components";
import { FaCalendar, FaTag, FaMapMarkerAlt } from "react-icons/fa";

export default function Promos() {
  // Cette liste sera remplacée par les données de l'admin
  const promos = [
    {
      id: 1,
      title: "Séjour à Paris",
      description: "Profitez de -30% sur votre séjour romantique à Paris",
      location: "Paris, France",
      validUntil: "2025-05-30",
      discount: "30%",
      originalPrice: "1000€",
      promoPrice: "700€"
    },
    // Plus de promos seront ajoutées par l'admin
  ];

  return (
    <Section>
      <div className="title">
        <h2>Nos Promotions Exclusives</h2>
        <p>Découvrez nos meilleures offres du moment</p>
      </div>
      
      <div className="promos-container">
        {promos.map((promo) => (
          <div className="promo-card" key={promo.id}>
            <div className="discount-badge">{promo.discount}</div>
            <div className="promo-content">
              <h3>{promo.title}</h3>
              <p>{promo.description}</p>
              
              <div className="promo-details">
                <div className="detail">
                  <FaMapMarkerAlt />
                  <span>{promo.location}</span>
                </div>
                <div className="detail">
                  <FaCalendar />
                  <span>Valable jusqu'au {new Date(promo.validUntil).toLocaleDateString()}</span>
                </div>
                <div className="detail">
                  <FaTag />
                  <span>
                    <del>{promo.originalPrice}</del> {promo.promoPrice}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

const Section = styled.section`
  padding: 5rem 0;
  background: #f8f9fa;

  .title {
    text-align: center;
    margin-bottom: 4rem;

    h2 {
      font-size: 2.5rem;
      color: #2d3748;
      margin-bottom: 1rem;
    }

    p {
      color: #718096;
      font-size: 1.1rem;
    }
  }

  .promos-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
  }

  .promo-card {
    background: white;
    border-radius: 1rem;
    overflow: hidden;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    position: relative;
    transition: transform 0.3s ease;

    &:hover {
      transform: translateY(-5px);
    }

    .discount-badge {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: #8338ec;
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 2rem;
      font-weight: bold;
    }

    .promo-content {
      padding: 2rem;

      h3 {
        color: #2d3748;
        font-size: 1.5rem;
        margin-bottom: 1rem;
      }

      p {
        color: #4a5568;
        margin-bottom: 1.5rem;
      }

      .promo-details {
        display: flex;
        flex-direction: column;
        gap: 1rem;

        .detail {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #718096;

          svg {
            color: #8338ec;
          }

          del {
            color: #a0aec0;
            margin-right: 0.5rem;
          }
        }
      }
    }
  }

  @media (max-width: 768px) {
    padding: 3rem 0;
    
    .title h2 {
      font-size: 2rem;
    }

    .promos-container {
      grid-template-columns: 1fr;
      padding: 0 1rem;
    }
  }
`;
