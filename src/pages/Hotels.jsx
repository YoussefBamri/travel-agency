import React from 'react';
import styled from 'styled-components';
import HotelBooking from '../components/HotelBooking';

export default function Hotels() {
  return (
    <Container>
      <HotelBooking />
    </Container>
  );
}

const Container = styled.div`
  padding-top: 80px; // Pour éviter que le contenu ne soit caché derrière la navbar fixe
  min-height: 100vh;
  background-color: #f5f5f5;
`;
