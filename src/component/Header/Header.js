import classes from "./Header.module.css";
import HeaderCartButton from "./HeaderCartButton";

export default function Header({ onOpenCart }) {
  return (
    <header className={classes.header}>
      <div className={"site-shell " + classes.inner}>
        <a href="#top" className={classes.brand} aria-label="Highbee Takeout home">
          <span className={classes.mark} aria-hidden="true">H</span>
          <span className={classes.wordmark}>highbee<span>TAKEOUT</span></span>
        </a>
        <nav aria-label="Main navigation" className={classes.nav}>
          <a href="#menu">Menu</a>
          <HeaderCartButton onOpen={onOpenCart} />
        </nav>
      </div>
    </header>
  );
}

