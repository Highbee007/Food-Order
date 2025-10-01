import classes from "./MealSummary.module.css";

const MealSummary = () => {
  return (
    <section className={classes.summary}>
      <h2>Delicious Meals, Made Fresh Just for You! Bon Appetit!!!</h2>
      <p>
        Explore our wide range of mouth-watering dishes and pick your favorite
        meal for Lunch or Dinner, all from the comfort of your home.
      </p>
      <p>
        Every meal is carefully prepared by experienced chefs using only
        high-quality ingredients to give you the best taste experience.
      </p>
    </section>
  );
};

export default MealSummary;
