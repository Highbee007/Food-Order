import { useContext } from "react";
import CartContext from "../../store/cart-context";
import CartIcon from "./CartIcon";
import classes from "./HeaderCartButton.module.css";

export default function HeaderCartButton({ onOpen }) {
  const { itemCount } = useContext(CartContext);

  return (
    <button
      type="button"
      className={classes.button}
      aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
      aria-haspopup="dialog"
      onClick={(event) => {
        event.currentTarget.focus();
        onOpen();
      }}
    >
      <span className={classes.icon} aria-hidden="true"><CartIcon /></span>
      Cart
      <span className={classes.badge} aria-hidden="true">{itemCount}</span>
    </button>
  );
}

