import { useEffect, useState } from "react";
import classes from "./MealForm.module.css";

export default function MealForm({ id, name, onAdd }) {
  const [amount, setAmount] = useState("1");
  const [added, setAdded] = useState(0);
  const fieldId = "amount-" + id;

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(0), 1200);
    return () => window.clearTimeout(timer);
  }, [added]);

  function submit(event) {
    event.preventDefault();
    const quantity = Number(amount);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) return;
    onAdd(quantity);
    setAdded((count) => count + 1);
  }

  return (
    <form className={classes.form} onSubmit={submit}>
      <label className="visually-hidden" htmlFor={fieldId}>Quantity for {name}</label>
      <input
        id={fieldId}
        type="number"
        min="1"
        max="5"
        step="1"
        required
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
      />
      <button className={classes.add} type="submit" aria-label={`Add ${name} to cart`}>
        <span aria-hidden="true">{added ? "✓" : "+"}</span> {added ? "Added" : "Add"}
      </button>
    </form>
  );
}

