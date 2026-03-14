import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './Navbar.css';
import { Image } from 'react-bootstrap';

function NavbarExample() {
  return (
    <Navbar bg="dark" data-bs-theme="dark" fixed="top">
        <div style={{ width: '25vw' }}>
          // Took out vertical-nav here below
          <Nav className="flex-column">
            <Image src='/assets/headshot.JPG' roundedCircle style={{ width: '150px' }}/>
            <Nav.Link href="#name">Serena Manwani</Nav.Link>
            <Nav.Link href="mailto:serenamanwani09@gmail.com">serenamanwani09@gmail.com</Nav.Link>
            <Nav.Link href="#introduction">Introduction</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#workexperience">Work Experience</Nav.Link>
            <Nav.Link href="#projects">Projects</Nav.Link>
          </Nav>
        </div>
    </Navbar>
  );
}

export { NavbarExample };
