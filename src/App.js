import { useState } from "react";
import Header from "./components/Header/Header";
import MealSummary from "./components/Layout/MealSummary";
import Meals from "./components/Meals/Meals";
import Cart from "./components/Cart/Cart";
import CartContextProvider from "./store/CartContextProvider";

export default function App() {
  const [cartIsOpen, setCartIsOpen] = useState(false);

  return (
    <CartContextProvider>
      <a className="skip-link" href="#menu">Skip to menu</a>
      <Header onOpenCart={() => setCartIsOpen(true)} />
      <main id="top">
        <MealSummary />
        <Meals />
      </main>
      <footer className="site-footer">
        <div className="site-shell footer-inner">
          <span className="footer-brand">Highbee Takeout</span>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
      {cartIsOpen && <Cart onClose={() => setCartIsOpen(false)} />}
    </CartContextProvider>
  );
}

