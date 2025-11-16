import React, { useState } from 'react';
import styled from 'styled-components';
import { FaSearch, FaSort, FaEye, FaTrash, FaEdit } from 'react-icons/fa';

const ClientsList = () => {
  // État pour la recherche et le tri
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'bookingDate', direction: 'desc' });

  // Exemple de données (à remplacer par les données de la base de données)
  const [clients] = useState([
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phone: '+1234567890',
      bookingDate: '2025-04-20',
      tripName: 'Paris Adventure',
      status: 'Confirmed',
      totalAmount: 1200,
      participants: 2
    },
    // Plus d'exemples...
  ]);

  // Fonction de tri
  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc',
    });
  };

  // Fonction de recherche
  const filteredClients = clients.filter((client) => {
    const searchStr = searchTerm.toLowerCase();
    return (
      client.firstName.toLowerCase().includes(searchStr) ||
      client.lastName.toLowerCase().includes(searchStr) ||
      client.email.toLowerCase().includes(searchStr) ||
      client.tripName.toLowerCase().includes(searchStr)
    );
  });

  // Fonction de tri des résultats
  const sortedClients = [...filteredClients].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  return (
    <Container>
      <Header>
        <h2>Clients List</h2>
        <SearchBar>
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search clients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </SearchBar>
      </Header>

      <TableContainer>
        <Table>
          <thead>
            <tr>
              <th onClick={() => handleSort('bookingDate')}>
                Booking Date <FaSort />
              </th>
              <th onClick={() => handleSort('lastName')}>
                Client Name <FaSort />
              </th>
              <th onClick={() => handleSort('email')}>
                Contact <FaSort />
              </th>
              <th onClick={() => handleSort('tripName')}>
                Trip <FaSort />
              </th>
              <th onClick={() => handleSort('participants')}>
                Participants <FaSort />
              </th>
              <th onClick={() => handleSort('totalAmount')}>
                Amount <FaSort />
              </th>
              <th onClick={() => handleSort('status')}>
                Status <FaSort />
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedClients.map((client) => (
              <tr key={client.id}>
                <td>{client.bookingDate}</td>
                <td>{`${client.firstName} ${client.lastName}`}</td>
                <td>
                  <ContactInfo>
                    <div>{client.email}</div>
                    <div>{client.phone}</div>
                  </ContactInfo>
                </td>
                <td>{client.tripName}</td>
                <td>{client.participants}</td>
                <td>€{client.totalAmount}</td>
                <td>
                  <StatusBadge status={client.status}>{client.status}</StatusBadge>
                </td>
                <td>
                  <ActionButtons>
                    <button className="view">
                      <FaEye />
                    </button>
                    <button className="edit">
                      <FaEdit />
                    </button>
                    <button className="delete">
                      <FaTrash />
                    </button>
                  </ActionButtons>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </TableContainer>
    </Container>
  );
};
export default ClientsList;
const Container = styled.div`
  padding: 2.5rem;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin: 2rem auto;
  max-width: 95%;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);

  h2 {
    color: #2d3748;
    font-size: 1.8rem;
    font-weight: 600;
    letter-spacing: -0.5px;
    margin: 0;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -1.5rem;
      left: 0;
      width: 60px;
      height: 4px;
      background: linear-gradient(90deg, #4361ee, #3a0ca3);
      border-radius: 2px;
    }
  }
`;

const SearchBar = styled.div`
  position: relative;
  width: 350px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }

  .search-icon {
    position: absolute;
    left: 18px;
    top: 50%;
    transform: translateY(-50%);
    color: #718096;
    z-index: 2;
  }

  input {
    width: 100%;
    padding: 12px 20px 12px 50px;
    border: 1px solid rgba(113, 128, 150, 0.2);
    border-radius: 30px;
    font-size: 0.95rem;
    background-color: rgba(247, 250, 252, 0.7);
    backdrop-filter: blur(5px);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);

    &:focus {
      outline: none;
      border-color: rgba(67, 97, 238, 0.5);
      box-shadow: 0 4px 12px rgba(67, 97, 238, 0.15);
      background-color: #ffffff;
    }

    &::placeholder {
      color: #a0aec0;
      font-weight: 300;
    }
  }
`;

const TableContainer = styled.div`
  overflow-x: auto;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
`;

const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  min-width: 800px;
  
  thead {
    position: sticky;
    top: 0;
    z-index: 10;
  }

  th, td {
    padding: 1.25rem 1.5rem;
    text-align: left;
    vertical-align: middle;
  }

  th {
    background-color: #f8fafc;
    font-weight: 600;
    color: #2d3748;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    border-bottom: 2px solid rgba(0, 0, 0, 0.05);
    white-space: nowrap;

    &:first-child {
      border-top-left-radius: 12px;
    }

    &:last-child {
      border-top-right-radius: 12px;
    }

    &:hover {
      background-color: #edf2f7;
    }

    svg {
      margin-left: 8px;
      font-size: 0.9rem;
      opacity: 0.7;
      transition: opacity 0.2s;
    }

    &:hover svg {
      opacity: 1;
    }
  }

  tbody tr {
    transition: all 0.2s;
    background-color: #ffffff;
    
    &:nth-child(even) {
      background-color: #f8fafc;
    }

    &:hover {
      transform: translateX(4px);
      box-shadow: 4px 0 0 0 #4361ee inset;
      background-color: #f0f4ff;
    }

    &:last-child {
      td {
        &:first-child {
          border-bottom-left-radius: 12px;
        }
        &:last-child {
          border-bottom-right-radius: 12px;
        }
      }
    }
  }

  td {
    color: #4a5568;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  
  .name {
    color: #2d3748;
    font-weight: 500;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    
    .flag {
      margin-right: 8px;
      width: 20px;
      height: 15px;
      border-radius: 2px;
      box-shadow: 0 1px 2px rgba(0,0,0,0.1);
    }
  }
  
  .contact {
    color: #718096;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    
    svg {
      margin-right: 6px;
      font-size: 0.8rem;
    }
  }
`;

const StatusBadge = styled.span`
  padding: 8px 16px;
  border-radius: 24px;
  font-size: 0.85rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 90px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  
  &::before {
    content: '';
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-right: 8px;
  }
  
  ${({ status }) => {
    switch (status) {
      case 'Confirmed':
        return `
          background-color: rgba(25, 118, 210, 0.1);
          color: #1976d2;
          &::before { background-color: #1976d2; }
        `;
      case 'Pending':
        return `
          background-color: rgba(245, 124, 0, 0.1);
          color: #f57c00;
          &::before { background-color: #f57c00; }
        `;
      case 'Cancelled':
        return `
          background-color: rgba(211, 47, 47, 0.1);
          color: #d32f2f;
          &::before { background-color: #d32f2f; }
        `;
      default:
        return `
          background-color: rgba(74, 85, 104, 0.1);
          color: #4a5568;
          &::before { background-color: #4a5568; }
        `;
    }
  }}
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 10px;

  button {
    padding: 8px 12px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.85rem;
    font-weight: 500;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    
    svg {
      margin-right: 6px;
      font-size: 0.9rem;
    }

    &.view {
      background: linear-gradient(135deg, rgba(25, 118, 210, 0.1), rgba(25, 118, 210, 0.2));
      color: #1976d2;
      &:hover { 
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(25, 118, 210, 0.15);
      }
    }

    &.edit {
      background: linear-gradient(135deg, rgba(46, 125, 50, 0.1), rgba(46, 125, 50, 0.2));
      color: #2e7d32;
      &:hover { 
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(46, 125, 50, 0.15);
      }
    }

    &.delete {
      background: linear-gradient(135deg, rgba(211, 47, 47, 0.1), rgba(211, 47, 47, 0.2));
      color: #d32f2f;
      &:hover { 
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(211, 47, 47, 0.15);
      }
    }
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(0, 0, 0, 0.05);

  .info {
    color: #718096;
    font-size: 0.9rem;
  }

  .controls {
    display: flex;
    gap: 8px;
  }

  button {
    padding: 8px 16px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 8px;
    background-color: #fff;
    color: #4a5568;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;

    &:hover {
      background-color: #f8fafc;
      border-color: rgba(0, 0, 0, 0.15);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &.active {
      background-color: #4361ee;
      color: white;
      border-color: #4361ee;
    }

    svg {
      margin: 0 4px;
    }
  }
`;

const LanguageSelector = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 20;

  select {
    padding: 8px 12px;
    border-radius: 8px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    background-color: rgba(255, 255, 255, 0.9);
    color: #4a5568;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s;
    appearance: none;
    padding-right: 32px;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 10px center;
    background-size: 16px;

    &:hover {
      border-color: rgba(0, 0, 0, 0.2);
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }

    &:focus {
      outline: none;
      border-color: #4361ee;
      box-shadow: 0 0 0 2px rgba(67, 97, 238, 0.2);
    }
  }
`;

export {
  Container,
  Header,
  SearchBar,
  TableContainer,
  Table,
  ContactInfo,
  StatusBadge,
  ActionButtons,
  Pagination,
  LanguageSelector
};
