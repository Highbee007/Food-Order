import breakfast from "../../assets/breakfast.jpg";
import fries from "../../assets/breakfast1.jpg";
import burger from "../../assets/image1.jpg";
import burgerDuo from "../../assets/image2.jpg";
import spaghetti from "../../assets/africa1.jpg";
import rice from "../../assets/africa2.jpg";
import doughnut from "../../assets/desserts1.jpg";
import cake from "../../assets/desserts2.jpg";
import familyOne from "../../assets/family1.jpg";
import familyTwo from "../../assets/family2.jpg";

export const categories = ["All dishes", "Breakfast", "Burgers", "Mains", "Desserts", "Family meals"];

export const menu = [
  { id: "b3", category: "Burgers", image: burger, name: "Beef Burger", priceCents: 1969, description: "A stacked beef burger on a toasted sesame bun." },
  { id: "b6", category: "Mains", image: rice, name: "Rice, Beef & Hot Sauce", priceCents: 1599, description: "Fluffy white rice with tender beef and a kick of hot sauce." },
  { id: "b7", category: "Desserts", image: doughnut, name: "Crispy Doughnut", priceCents: 980, description: "A glazed doughnut finished with a generous shower of sprinkles." },
  { id: "b1", category: "Breakfast", image: breakfast, name: "Egg & Cheese Toast", priceCents: 2399, description: "Toasted bread with egg and cheese, served with a cup of coffee." },
  { id: "b2", category: "Breakfast", image: fries, name: "Fries & Ham", priceCents: 3399, description: "Golden fries, ham, and a side of vegetables." },
  { id: "b4", category: "Burgers", image: burgerDuo, name: "Beef Burger Duo", priceCents: 3847, description: "Two beef burgers for sharing." },
  { id: "b5", category: "Mains", image: spaghetti, name: "Spaghetti with Sauce", priceCents: 1396, description: "Spaghetti served with a rich tomato sauce." },
  { id: "b8", category: "Desserts", image: cake, name: "Chocolate Cake", priceCents: 5099, description: "Layers of chocolate cake and frosting." },
  { id: "b9", category: "Family meals", image: familyOne, name: "Family Special 1", priceCents: 10499, description: "An assortment of dishes to share around the table." },
  { id: "b10", category: "Family meals", image: familyTwo, name: "Family Special 2", priceCents: 15599, description: "A large spread of mains and sides for the whole table." },
];

export const mealsById = new Map(menu.map((meal) => [meal.id, meal]));

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export const formatPrice = (cents) => currency.format(cents / 100);

