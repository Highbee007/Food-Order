import hero from "../../assets/image1.jpg";
import classes from "./MealSummary.module.css";

export default function MealSummary() {
  return (
    <section className={"site-shell " + classes.hero} aria-labelledby="hero-title">
      <img className={classes.photo} src={hero} alt="" fetchpriority="high" />
      <div className={classes.content}>
        <h1 id="hero-title">Good food.<br /><em>Great mood.</em></h1>
        <p>From stacked burgers to hearty meals and sweet treats, find your next favorite bite.</p>
        <a className="button-primary" href="#menu">Explore the menu <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}

