import 'bootstrap/dist/css/bootstrap.min.css'
import './App.scss'
import { useEffect, useState } from 'react';
import Item from './components/Item/Item';
import FormTaskGoal from './components/Form/Form';
import Menu from './components/Menu/Menu';
import { Container, Row, Col } from 'react-bootstrap';
import AddingMobileButton from './components/AddingMobileButton/AddingMobileButton';
import Modal from 'react-bootstrap/Modal';
import { useMenuStore } from './components/Store/menuStore';
import { useTaskStore} from './components/Store/taskStore';
import { useGoalStore} from './components/Store/goalStore';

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

const fetchTasks = useTaskStore((state) => state.fetchTasks);
const fetchGoals = useGoalStore((state) => state.fetchGoals);

useEffect(() => {
  fetchTasks();
  fetchGoals();
}, []);
 
  return (
    <div className="App">
     <Menu />

     <Container>
      <Row>
        <Col className="d-none d-md-block">
          <FormTaskGoal/>
        </Col>

        <Col>
        <div className="d-md-none overlapping-div" onClick={handleOpenModal}>
          <AddingMobileButton/>
        </div>
          <Row> 
          <div className="scrolling">
            {isActiveInMenu==='tasks' ? (
              tasks.map((task) => (
                <Item key={task._id} item={task} />
              ))
            ) : (
              goals.map((goal) => (
                <Item key={goal._id} item={goal} />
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