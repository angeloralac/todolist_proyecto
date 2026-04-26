import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './Menu.scss';
import { useMenuStore } from '../Store/menuStore';

function Menu() {
  const active = useMenuStore((state) => state.menu.active);
  const setActive = useMenuStore((state) => state.setActive);
  return (
    <Navbar expand="lg" className="menu-navbar">
      <Container>
        <Navbar.Brand href="#home" className="menu-brand">
          To do List
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav activeKey={active} onSelect={(selectedKey) => setActive(selectedKey ?? 'tasks')} className="ms-auto">
            <Nav.Link eventKey="tasks">Tareas</Nav.Link>
              <Nav.Link eventKey="metas">Metas</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Menu;