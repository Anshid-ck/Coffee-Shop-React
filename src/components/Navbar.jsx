import React from 'react';
import { Navbar as BootstrapNavbar, Nav, Container } from 'react-bootstrap';
import { NavLink, useLocation } from 'react-router-dom';
import Logo from '../assets/Logo.png'; // Import the logo image
import '../assets/css/Navbar.css'

const Navbar = () => {
  const location = useLocation();

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <BootstrapNavbar.Brand href="/">
          <span className="navbar-logo">
            <img src={Logo} alt="Logo" /> Brew Blend{/* Use the imported image */}
          </span>
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto me-auto">
            <Nav.Link as={NavLink} to="/" exact activeClassName="active" className="nav-link">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} href="#menu" activeClassName="active" className="nav-link">
              Menu
            </Nav.Link>
            <Nav.Link as={NavLink} href="#products" activeClassName="active" className="nav-link">
              Products
            </Nav.Link>
            <Nav.Link as={NavLink} href="#about" activeClassName="active" className="nav-link">
              About
            </Nav.Link>
            <Nav.Link as={NavLink} href="#contact" activeClassName="active" className="nav-link">
              Contact
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;