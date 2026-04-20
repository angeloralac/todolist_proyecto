import 'bootstrap/dist/css/bootstrap.min.css'
import './App.scss'
import { useState } from 'react';
import Item from './components/Item/Item';
import FormTaskGoal from './components/Form/Form';
import Menu from './components/Menu/Menu';
import { Container, Row, Col } from 'react-bootstrap';
import AddingMobileButton from './components/AddingMobileButton/AddingMobileButton';
import Modal from 'react-bootstrap/Modal';

function App() {
const [showModal, setShowModal] = useState(false);
const handleOpenModal = () => setShowModal(true);
const handleCloseModal = () => setShowModal(false);
const handleAddGoal = () => {
  setShowModal(false);
};
  return (
    <div className="App">
     <Menu />

     <Container>
      <Row>
        <Col className="d-none d-md-block">
          <FormTaskGoal />
        </Col>

        <Col>
        <div className="d-md-none overlapping-div" onClick={handleOpenModal}>
          <AddingMobileButton/>
        </div>
          <Row> 
          <div className="scrolling">
            <Item/>
            <Item/>
            <Item/>
            <Item/>
          </div>
          </Row>
        </Col>
      </Row>
     </Container>
     <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Agregar Meta</Modal.Title>
        </Modal.Header>
       
        <Modal.Body>
          <FormTaskGoal onAdd={handleAddGoal}/>
        </Modal.Body>
      </Modal> 
    </div>  
     
    
  )
}

export default App