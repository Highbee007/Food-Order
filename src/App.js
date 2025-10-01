import { useState } from "react";
import Header from "./component/Header/Header";
import Meals from "./component/Meals/Meals";
import Cart from "./component/Cart/Cart";
import CartProvder from "./store/CartContextProvider";

function App() {
  const [cartIsShow, setCartIsShown] = useState(false);

  const showCartHandler = () => {
    setCartIsShown(true);
  };

  const hideCartHandler = () => {
    setCartIsShown(false);
  };

  return (
    <CartProvder>
      {cartIsShow && <Cart onClose={hideCartHandler} />}
      <Header show={showCartHandler} />
      <main>
        <Meals />
      </main>
    </CartProvder>
  );
}

export default App;