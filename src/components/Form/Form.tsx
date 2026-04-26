import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Form.scss';

import { useTaskStore } from '../Store/taskStore';
import { useGoalStore } from '../Store/goalStore';
import { useMenuStore } from '../Store/menuStore';
import { useRef } from 'react';

type FormTaskGoalProps = {
  onAdd?: () => void;
}

function FormTaskGoal({ onAdd }: FormTaskGoalProps) {
const inputRefName = useRef<HTMLInputElement>(null);
const inputRefDescription = useRef<HTMLTextAreaElement>(null);
const inputRefDueDate = useRef<HTMLInputElement>(null);
const isActiveInMenu = useMenuStore((state) => state.menu.active);
const addTask = useTaskStore((state) => state.addTask);
const addGoal = useGoalStore((state) => state.addGoal);



  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
     e.preventDefault();
    const name = inputRefName.current?.value;
    const description = inputRefDescription.current?.value;
    const dueDate = inputRefDueDate.current?.value;
    if (name && description && dueDate) {
      if (isActiveInMenu === 'tasks'){
       addTask({ id: Date.now(). toString(), name, description, dueDate}) 
      } else {
        addGoal ({ id: Date.now(). toString(), name, description, dueDate})
       
      }
   
    if (onAdd) {
      onAdd();
    }
  } 
};

  return (
      <Form className="form-task-goal" onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formTaskGoalName">
        <Form.Label>Nombre</Form.Label>
        <Form.Control type="text" ref={inputRefName} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formTaskGoalDescription">
        <Form.Label>Descripción</Form.Label>
        <Form.Control type="text" ref={inputRefDescription}/>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formTaskGoalDate">
        <Form.Label>Fecha límite</Form.Label>
        <Form.Control type="date" ref={inputRefDueDate}/>
      </Form.Group>

      <Button variant="primary" type="submit">
        Agregar Meta
      </Button>
    </Form>
  );
}

export default FormTaskGoal;