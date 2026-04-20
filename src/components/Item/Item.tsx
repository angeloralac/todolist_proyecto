import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Item.scss';

function Item() {
  return (
    <div className="item-wrapper">
      <Card className="goal-card">
        <Card.Body>
          <Card.Title>Meta 1</Card.Title>

          <Card.Text className="fw-bold">
            Descripción
          </Card.Text>
          <Card.Text>
            Descripción 1
          </Card.Text>

          <Card.Text className="fw-bold">
            Fecha de Vencimiento
          </Card.Text>
          <Card.Text>
            15/05/2026
          </Card.Text>

          <Button>Eliminar</Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Item;