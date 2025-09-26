// src/components/UserPanel.js
import React from 'react';
import styled from 'styled-components';

// Styled Components
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #f0f4f8;
`;

const PanelBox = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  width: 80%;
  max-width: 600px;
  text-align: center;
`;

const Title = styled.h2`
  color: #333;
  margin-bottom: 1rem;
`;

const Description = styled.p`
  color: #666;
  font-size: 1.1rem;
  line-height: 1.5;
`;

function UserPanel() {
  return (
    <Container>
      <PanelBox>
        <Title>Welcome to the User Panel</Title>
        <Description>This is a secure area for logged-in users.</Description>
      </PanelBox>
    </Container>
  );
}

export default UserPanel;
