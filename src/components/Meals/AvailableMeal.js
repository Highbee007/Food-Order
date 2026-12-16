import { useContext, useState } from "react";
import CartContext from "../../store/cart-context";
import MealItem from "./MealItem/MealItem";
import { categories, menu } from "./menu";
import classes from "./AvailableMeal.module.css";

export default function AvailableMeals() {
  const [category, setCategory] = useState(categories[0]);
  const [message, setMessage] = useState("");
  const { addItem, itemCount } = useContext(CartContext);
  const meals = category === categories[0] ? menu : menu.filter((meal) => meal.category === category);

  function addMeal(meal, amount) {
    addItem(meal.id, amount);
    const count = itemCount + amount;
    setMessage(`${meal.name} added. ${count} ${count === 1 ? "item" : "items"} in your cart.`);
  }

  return (
    <section id="menu" className={"site-shell " + classes.section} aria-labelledby="menu-title">
      <div className={classes.heading}>
        <h2 id="menu-title">The menu<span aria-hidden="true">.</span></h2>
        <p aria-live="polite">{meals.length} {meals.length === 1 ? "dish" : "dishes"}</p>
      </div>
      <div className={classes.filters} role="group" aria-label="Filter by category">
        {categories.map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={category === option}
            onClick={() => setCategory(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">{message}</p>
      <ul className={classes.grid}>
        {meals.map((meal) => (
          <MealItem key={meal.id} meal={meal} onAdd={(amount) => addMeal(meal, amount)} />
        ))}
      </ul>
    </section>
  );
}

