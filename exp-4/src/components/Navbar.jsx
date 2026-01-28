import { Navbar as BSNavbar, Nav, NavDropdown, Form, Button, Container } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';

/**
 * Responsive Navbar component (Experiment-4).
 * - Import Navbar from react-bootstrap
 * - Navigation links: Home, Features, Pricing, More (dropdown)
 * - Search form
 * - Collapses to toggler on small screens (navbar-expand-lg)
 */
export default function Navbar() {
  return (
    <BSNavbar
      expand="lg"
      className="bg-primary shadow-sm"
      data-bs-theme="dark"
      fixed="top"
    >
      <Container fluid>
        <BSNavbar.Brand as={Link} to="/" className="fw-bold">
          TaskMaster
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="navbar-content" aria-label="Toggle navigation" />
        <BSNavbar.Collapse id="navbar-content">
          <Nav className="me-auto mb-2 mb-lg-0">
            <Nav.Link
              as={NavLink}
              to="/"
              end
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/features" className={({ isActive }) => (isActive ? 'active' : '')}>
              Features
            </Nav.Link>
            <Nav.Link as={NavLink} to="/pricing" className={({ isActive }) => (isActive ? 'active' : '')}>
              Pricing
            </Nav.Link>
            <NavDropdown title="More" id="navbar-more-dropdown" align="end">
              <NavDropdown.Item as={Link} to="/about">
                About
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/contact">
                Contact
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Form className="d-flex" role="search" onSubmit={(e) => e.preventDefault()}>
            <Form.Control
              type="search"
              placeholder="Search Tasks"
              className="me-2"
              aria-label="Search tasks"
            />
            <Button type="submit" variant="light" className="text-primary">
              Search
            </Button>
          </Form>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}
