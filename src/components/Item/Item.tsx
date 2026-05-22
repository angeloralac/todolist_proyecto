import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Item.scss';

import type { Task } from '../Store/taskStore';
import type { goal } from '../Store/goalStore';
import { useTaskStore } from '../Store/taskStore';
import { useGoalStore } from '../Store/goalStore';    
import { useMenuStore } from '../Store/menuStore';


function Item(props: { item: Task | goal }) {

  const isActiveInMenu = useMenuStore((state) => state.menu.active);

  const removeTask = useTaskStore((state) => state.removeTask);
  const removeGoal = useGoalStore((state) => state.removeGoal);

  const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (isActiveInMenu === 'tasks') {
      removeTask((props.item as Task)._id);
    } else {
      removeGoal((props.item as goal)._id);
    }
  }
console.log("ITEM COMPLETO:", props.item);
console.log("ID GOAL:", (props.item as any)._id);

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
            {props.item.duedate}
          </Card.Text>

          <Button onClick={handleRemove}>Elimnar</Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Item;