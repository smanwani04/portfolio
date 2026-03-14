import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';

export const TopNav: React.FC = () => {
  return (
    <Navbar bg="dark" variant="dark" fixed="top">
      <Container fluid>
        <Navbar.Brand style={{ fontWeight: 600 }}>
          skinmind
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};

