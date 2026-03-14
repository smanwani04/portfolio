import React from 'react';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useAppState } from '../../context/AppStateContext';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab } = useAppState();

  return (
    <Navbar bg="light" fixed="bottom" className="justify-content-around border-top">
      <Nav activeKey={activeTab} className="w-100 justify-content-around">
        <Nav.Link eventKey="home" onClick={() => setActiveTab('home')}>
          Home
        </Nav.Link>
        <Nav.Link eventKey="routine" onClick={() => setActiveTab('routine')}>
          Routine
        </Nav.Link>
        <Nav.Link eventKey="analyze" onClick={() => setActiveTab('analyze')}>
          Analyze
        </Nav.Link>
        <Nav.Link eventKey="explore" onClick={() => setActiveTab('explore')}>
          Explore
        </Nav.Link>
        <Nav.Link eventKey="profile" onClick={() => setActiveTab('profile')}>
          Profile
        </Nav.Link>
      </Nav>
    </Navbar>
  );
};

