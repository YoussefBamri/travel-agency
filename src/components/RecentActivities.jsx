import React from 'react';
import styled from 'styled-components';
import { FaCircle } from 'react-icons/fa';

const activities = [
  {
    id: 1,
    type: 'booking',
    message: 'Nouvelle réservation pour Paris',
    time: 'Il y a 5 minutes'
  },
  {
    id: 2,
    type: 'user',
    message: 'Nouveau client inscrit',
    time: 'Il y a 15 minutes'
  },
  {
    id: 3,
    type: 'system',
    message: 'Mise à jour du système',
    time: 'Il y a 30 minutes'
  },
  {
    id: 4,
    type: 'booking',
    message: 'Réservation confirmée pour Tokyo',
    time: 'Il y a 1 heure'
  }
];

export default function RecentActivities() {
  return (
    <ActivityList>
      {activities.map(activity => (
        <ActivityItem key={activity.id}>
          <ActivityIcon type={activity.type}>
            <FaCircle />
          </ActivityIcon>
          <ActivityContent>
            <ActivityMessage>{activity.message}</ActivityMessage>
            <ActivityTime>{activity.time}</ActivityTime>
          </ActivityContent>
        </ActivityItem>
      ))}
    </ActivityList>
  );
}

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 0.5rem;
  border-radius: 0.5rem;
  transition: background-color 0.3s;

  &:hover {
    background-color: #f8f9fc;
  }
`;

const ActivityIcon = styled.div`
  color: ${props => {
    switch (props.type) {
      case 'booking':
        return '#4e73df';
      case 'user':
        return '#1cc88a';
      case 'system':
        return '#f6c23e';
      default:
        return '#858796';
    }
  }};
  font-size: 0.5rem;
  padding-top: 0.5rem;
`;

const ActivityContent = styled.div`
  flex: 1;
`;

const ActivityMessage = styled.div`
  font-size: 0.9rem;
  color: #2e3a4d;
  margin-bottom: 0.25rem;
`;

const ActivityTime = styled.div`
  font-size: 0.75rem;
  color: #858796;
`;
