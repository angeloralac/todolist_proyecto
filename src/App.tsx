import 'bootstrap/dist/css/bootstrap.min.css'
import './App.scss'
import { use, useEffect, useState } from 'react';
import Item from './components/Item/Item';
import FormTaskGoal from './components/Form/Form';
import Menu from './components/Menu/Menu';
import { Container, Row, Col } from 'react-bootstrap';
import AddingMobileButton from './components/AddingMobileButton/AddingMobileButton';
import Modal from 'react-bootstrap/Modal';
import { useTaskStore } from './components/Store/taskStore';
import { useGoalStore } from './components/Store/goalStore';
import { useMenuStore } from './components/Store/menuStore';

function App() {
const [showModal, setShowModal] = useState(false);
const handleOpenModal = () => setShowModal(true);
const handleCloseModal = () => setShowModal(false);
const handleAddGoal = () => {
  setShowModal(false);
};
const tasks = useTaskStore((state) => state.tasks);
const goals = useGoalStore((state) => state.goals);
const isActiveInMenu = useMenuStore((state) => state.menu.active);

useEffect(() => {
  useTaskStore.getState().setTasks([
    {id: '1', name: 'Tarea 1', description: 'Descripción para tarea 1', dueDate: '2024-12-31'},
    {id: '2', name: 'Tarea 2', description: 'Descripción para tarea 2', dueDate: '2024-12-31'},
  ]);

  useGoalStore.getState().setGoals([
    {id: '1', name: 'Meta 1', description: 'Descripción para Meta 1', dueDate: '2024-12-31'},
    {id: '2', name: 'Meta 2', description: 'Descripción para Meta 2', dueDate: '2024-12-31'},
  ]);
}, []);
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
            {isActiveInMenu==='tasks' ? (
              tasks.map((task) => (
                <Item key={task.id} item={task} />
              ))
            ) : (
              goals.map((goal) => (
                <Item key={goal.id} item={goal} />
              ))
            )}
            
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