import React from 'react';
import styled from 'styled-components';
import ClientsList from '../components/ClientsList';

const ManageClients = () => {
  return (
    <Container>
      <Header>
        <h1>Client Management</h1>
        <p>View and manage all client bookings and information</p>
      </Header>
      <ClientsList />
    </Container>
  );
};

const Container = styled.div`
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 2rem;
  
  h1 {
    color: #333;
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: #666;
    font-size: 1rem;
  }
`;

export default ManageClients;
