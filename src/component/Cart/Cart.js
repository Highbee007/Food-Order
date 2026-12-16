import { useContext, useState } from "react";
import CartContext from "../../store/cart-context";
import CartIcon from "../Header/CartIcon";
import { formatPrice } from "../Meals/menu";
import Modal from "../UI/Modal/Modal";
import CartItem from "./CartItem";
import Checkout from "./Checkout";
import classes from "./Cart.module.css";

export default function Cart({ onClose }) {
  const cart = useContext(CartContext);
  const [checkout, setCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [details, setDetails] = useState({ fulfillment: "pickup", name: "", email: "", address: "" });
  const title = receipt ? "Order complete" : checkout ? "Checkout" : "Your cart";

  function placeOrder() {
    setReceipt({ fulfillment: details.fulfillment, itemCount: cart.itemCount, totalCents: cart.totalCents });
    setDetails({ fulfillment: "pickup", name: "", email: "", address: "" });
    cart.clearCart();
  }

  return (
    <Modal onClose={onClose} title={title}>
      {receipt ? (
        <div className={classes.empty}>
          <span className={classes.emptyIcon} aria-hidden="true">✓</span>
          <h3>Your demo order is complete.</h3>
          <p>
            {receipt.fulfillment === "pickup" ? "Pickup" : "Delivery"} · {receipt.itemCount} {receipt.itemCount === 1 ? "item" : "items"} · {formatPrice(receipt.totalCents)}
          </p>
          <button className="button-primary" type="button" onClick={onClose}>Back to the menu</button>
        </div>
      ) : cart.itemCount === 0 ? (
        <div className={classes.empty}>
          <span className={classes.emptyIcon} aria-hidden="true"><CartIcon /></span>
          <h3>Your cart is empty.</h3>
          <p>Add a dish from the menu to get started.</p>
          <button className="button-primary" type="button" onClick={onClose}>Back to the menu</button>
        </div>
      ) : (
        <>
          <div className={classes.body}>
            {checkout ? (
              <Checkout details={details} onChange={setDetails} onSubmit={placeOrder} />
            ) : (
              <ul className={classes.items}>
                {cart.items.map((item) => (
                  <CartItem key={item.id} item={item} onRemove={cart.removeItem} onAdd={cart.addItem} />
                ))}
              </ul>
            )}
          </div>
          <footer className={classes.footer}>
            <div className={classes.total} aria-live="polite">
              <span>{checkout ? "Order total" : "Subtotal"}</span>
              <strong>{formatPrice(cart.totalCents)}</strong>
            </div>
            {checkout ? (
              <div className={classes.actions}>
                <button type="button" className="button-secondary" onClick={() => setCheckout(false)}>Back to cart</button>
                <button className="button-primary" type="submit" form="checkout-form">Place demo order</button>
              </div>
            ) : (
              <button className="button-primary" type="button" onClick={() => setCheckout(true)}>
                Checkout <span aria-hidden="true">→</span>
              </button>
            )}
          </footer>
        </>
      )}
    </Modal>
  );
}

