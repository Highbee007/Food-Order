import { formatPrice } from "../menu";
import MealForm from "./MealForm";
import classes from "./MealItem.module.css";

export default function MealItem({ meal, onAdd }) {
  const { id, image, name, priceCents, description } = meal;

  return (
    <li className={classes.meal}>
      <img className={classes.image} src={image} alt="" loading="lazy" decoding="async" />
      <div className={classes.content}>
        <h3>{name}</h3>
        <p>{description}</p>
        <div className={classes.footer}>
          <strong>{formatPrice(priceCents)}</strong>
          <MealForm id={id} name={name} onAdd={onAdd} />
        </div>
      </div>
    </li>
  );
}

