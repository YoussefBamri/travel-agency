import React, { useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaUser, FaEnvelope, FaPhone, FaBookmark, FaTimes, FaPlane, FaHotel, FaCalendarAlt, FaEuroSign } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';

export default function AccountDetails({ isOpen, onClose, userDetails, bookings }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <GlassOverlay onClick={onClose}>
      <GlassPopup onClick={e => e.stopPropagation()}>
        <CloseButton onClick={onClose}>
          <FaTimes />
        </CloseButton>

        <UserHeader>
          <UserAvatar>
            {userDetails?.name?.charAt(0) || 'U'}
          </UserAvatar>
          <UserName>{userDetails?.name || 'Utilisateur'}</UserName>
          <UserEmail>{userDetails?.email || ''}</UserEmail>
        </UserHeader>

        <Section>
          <SectionTitle>
            <FaUser /> Personal Information
          </SectionTitle>
          <InfoGrid>
            <InfoItem>
              <Label><FaUser /> Name</Label>
              <Value>{userDetails?.name || 'Not provided'}</Value>
            </InfoItem>
            <InfoItem>
              <Label><FaEnvelope /> Email</Label>
              <Value>{userDetails?.email || 'Not provided'}</Value>
            </InfoItem>
            <InfoItem>
              <Label><FaPhone /> Phone</Label>
              <Value>{userDetails?.phone || 'Not provided'}</Value>
            </InfoItem>
          </InfoGrid>
        </Section>

        <Section>
          <SectionTitle>
            <FaBookmark /> My Bookings
          </SectionTitle>
          <BookingsList>
            {bookings && bookings.length > 0 ? (
              bookings.map((booking, index) => (
                <BookingCard key={index}>
                  <BookingHeader>
                    <HotelIcon><FaHotel /></HotelIcon>
                    <h4>{booking.hotelName}</h4>
                    <Status status={booking.status}>{booking.status}</Status>
                  </BookingHeader>
                  <BookingDetails>
                    <DetailItem>
                      <FaCalendarAlt />
                      <span>{new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}</span>
                    </DetailItem>
                    <DetailItem>
                      <MdLocationOn />
                      <span>{booking.destination || 'Unknown location'}</span>
                    </DetailItem>
                    <DetailItem>
                      <FaEuroSign />
                      <span>{booking.totalPrice}€</span>
                    </DetailItem>
                  </BookingDetails>
                </BookingCard>
              ))
            ) : (
              <NoBookings>
                <FaPlane style={{ fontSize: '2rem', opacity: 0.3 }} />
                <p>No bookings found</p>
              </NoBookings>
            )}
          </BookingsList>
        </Section>
      </GlassPopup>
    </GlassOverlay>
  );
}

// Animations
const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from { 
    opacity: 0;
    transform: translateY(20px) scale(0.98);
  }
  to { 
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
  100% { transform: translateY(0px); }
`;

// Styled Components
const GlassOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
  z-index: 10000;
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${fadeIn} 0.4s ease-out;
  padding: 20px;
`;

const GlassPopup = styled.div`
  width: 100%;
  max-width: 500px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2), 
              0 0 0 1px rgba(255, 255, 255, 0.1) inset;
  position: relative;
  animation: ${slideUp} 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.3);

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      to bottom right,
      rgba(255, 255, 255, 0.1),
      rgba(255, 255, 255, 0)
    );
    transform: rotate(30deg);
    pointer-events: none;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.05);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;

  svg {
    color: #666;
    font-size: 18px;
    transition: all 0.3s ease;
  }

  &:hover {
    background: rgba(0, 0, 0, 0.1);
    transform: rotate(90deg);

    svg {
      color: #333;
    }
  }
`;

const UserHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;
  position: relative;
  padding-bottom: 20px;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 3px;
    background: linear-gradient(to right, #6a11cb, #2575fc);
    border-radius: 3px;
  }
`;

const UserAvatar = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 15px;
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: bold;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  animation: ${float} 4s ease-in-out infinite;
`;

const UserName = styled.h2`
  margin: 0;
  color: #333;
  font-size: 24px;
  font-weight: 600;
`;

const UserEmail = styled.p`
  margin: 5px 0 0;
  color: #666;
  font-size: 14px;
`;

const Section = styled.div`
  margin-bottom: 25px;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
  }
`;

const SectionTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 20px 0;
  color: #444;
  font-size: 18px;
  font-weight: 600;

  svg {
    color: #6a11cb;
  }
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 15px;

  @media (min-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.span`
  font-size: 12px;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
  gap: 8px;

  svg {
    font-size: 14px;
    color: #6a11cb;
  }
`;

const Value = styled.span`
  font-size: 16px;
  color: #333;
  font-weight: 500;
`;

const BookingsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-height: 300px;
  overflow-y: auto;
  padding-right: 5px;

  &::-webkit-scrollbar {
    width: 5px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.05);
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 5px;
  }
`;

const BookingCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 15px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  border-left: 3px solid #6a11cb;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const BookingHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
`;

const HotelIcon = styled.div`
  width: 30px;
  height: 30px;
  background: rgba(106, 17, 203, 0.1);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6a11cb;
  flex-shrink: 0;

  svg {
    font-size: 14px;
  }
`;

const Status = styled.span`
  margin-left: auto;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  background-color: ${props => props.status === 'Confirmé' ? '#4CAF50' : '#FFA000'};
  color: white;
  box-shadow: 0 2px 5px ${props => props.status === 'Confirmé' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(255, 160, 0, 0.2)'};
`;

const BookingDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 10px;
`;

const DetailItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #555;

  svg {
    color: #6a11cb;
    font-size: 14px;
    opacity: 0.8;
  }
`;

const NoBookings = styled.div`
  text-align: center;
  padding: 30px 0;
  color: #999;

  p {
    margin-top: 10px;
    font-size: 14px;
  }
`;