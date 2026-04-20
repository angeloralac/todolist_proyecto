import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Form.scss';

type FormTaskGoalProps = {
  onAdd?: () => void;
}

function FormTaskGoal({ onAdd }: FormTaskGoalProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (onAdd) {
      onAdd();
    }
  }
  return (
      <Form className="form-task-goal" onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formTaskGoalName">
        <Form.Label>Nombre</Form.Label>
        <Form.Control type="text" placeholder="Ingresa el nombre de la meta" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formTaskGoalDescription">
        <Form.Label>Descripción</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Ingresa la descripción"
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formTaskGoalDate">
        <Form.Label>Fecha límite</Form.Label>
        <Form.Control type="date" />
      </Form.Group>

      <Button variant="primary" type="submit">
        Agregar Meta
      </Button>
    </Form>
  );
}

export default FormTaskGoal;