import { formatPrice } from "../Meals/menu";
import classes from "./CartItem.module.css";

export default function CartItem({ item, onRemove, onAdd }) {
  const { id, image, priceCents, name, amount } = item;

  return (
    <li className={classes.item}>
      <img src={image} alt="" />
      <div className={classes.details}>
        <h3>{name}</h3>
        <span>{formatPrice(priceCents)} each</span>
        <div className={classes.quantity} role="group" aria-label={`Quantity for ${name}`}>
          <button type="button" aria-label={`Remove one ${name}`} onClick={() => onRemove(id)}>−</button>
          <span aria-live="polite">{amount}</span>
          <button type="button" aria-label={`Add one ${name}`} onClick={() => onAdd(id)}>+</button>
        </div>
      </div>
      <strong>{formatPrice(priceCents * amount)}</strong>
    </li>
  );
}

