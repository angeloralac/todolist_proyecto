import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Item.scss';

import type { Task } from '../Store/taskStore';
import type { goal, Goal } from '../Store/goalStore';
import { useTaskStore } from '../Store/taskStore';
import { useGoalStore } from '../Store/goalStore';    
import { useMenuStore } from '../Store/menuStore';

const {removeTask} = useTaskStore.getState();
const {removeGoal} = useGoalStore.getState();

function Item(props: { item: Task | Goal }) {

  const isActiveInMenu = useMenuStore((state) => state.menu.active);
  const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (isActiveInMenu === 'tasks') {
      removeTask(props.item.id);
    } else {
      removeGoal(props.item.id);
    }
  }

  return (
    <div className="item-wrapper">
      <Card className="goal-card">
        <Card.Body>
          <Card.Title>{props.item.name}</Card.Title>
          <Card.Text className="fw-bold">
            Descripción
          </Card.Text>
          <Card.Text>
              {props.item.description}
          </Card.Text>

          <Card.Text className="fw-bold">
            Fecha de Vencimiento
          </Card.Text>
          <Card.Text>
            {props.item.dueDate}
          </Card.Text>

          <Button onClick={handleRemove}>Elimnar</Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Item;