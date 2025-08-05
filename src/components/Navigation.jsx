import { NavLink } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
import '../assets/assets'
import { assets } from '../assets/assets';
import Button from 'react-bootstrap/Button';
import '../components/Navigation.css'

function Navigation() {
  return (
    <Navbar expand="lg" className="bg-transparent  ">
      <Container>
        <Navbar.Brand href="#home" >
          <h1 className='me-auto my-2'><em>HomeNest</em></h1>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link className='mx-4' as={NavLink} to="/" >Home</Nav.Link>
            <Nav.Link className='mx-4' as={NavLink} to="/about">About</Nav.Link>
            <Nav.Link className='mx-4' as={NavLink} to="/projects">Projects</Nav.Link>
            <Nav.Link className='mx-4' as={NavLink} to="/testimonial">Testimonials</Nav.Link>
          </Nav>
          <Button  variant="outline-dark mx-2">Contact Us</Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navigation;