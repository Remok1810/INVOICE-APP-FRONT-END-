// src/components/Navbar.jsx
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

function AppNavbar() {
  const location = useLocation();

  return (
    <Navbar expand="lg" variant="dark" className="app-navbar mb-4" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/">INVOICE REPORT</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" active={location.pathname === "/"}>Home</Nav.Link>
            <Nav.Link as={Link} to="/total-report" active={location.pathname === "/total-report"}>Total Report</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
