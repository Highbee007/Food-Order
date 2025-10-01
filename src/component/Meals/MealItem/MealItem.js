// import Card from "../../UI/Card/Card";
import { useContext } from "react";
import MealForm from "./MealForm";
import classes from "./MealItem.module.css";
import CartContext from "../../../store/cart-context";


const MealItem = (props) => {
  const price = `$${props.price.toFixed(2)}`;


  const cartCtx = useContext(CartContext);


  const addItemToCartHandler = (amount) => {
    cartCtx.addItem({
      id: props.id,
      name: props.name,
      price: props.price,
      amount: amount,
      image: props.image,
    });
  };


  return (
    <li className={classes.meal}>
      <div className={classes.image}>
        <img src={props.image} alt={props.name} />
      </div>
      <div className={classes.about}>
        <h3>{props.name}</h3>
        <p className={classes.description}>{props.description}</p>
        <p className={classes.price}>{price}</p>
      </div>
      <MealForm onAddToCart={addItemToCartHandler} />
    </li>
  );
};


export default MealItem;