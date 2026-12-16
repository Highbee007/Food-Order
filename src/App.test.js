import "@testing-library/jest-dom";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

const storageKey = "highbee-cart-v1";
jest.setTimeout(30000);

function renderApp() {
  document.body.innerHTML = '<div id="overlay"></div><div id="root"></div>';
  return render(<App />, { container: document.getElementById("root") });
}

const addBurger = () => userEvent.click(screen.getByRole("button", { name: "Add Beef Burger to cart" }));
const openCart = () => userEvent.click(screen.getByRole("button", { name: /^Cart,/ }));
const dialog = () => within(screen.getByRole("dialog"));

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.body.innerHTML = "";
});

test("increments, decrements and removes the final unit without losing other items", async () => {
  renderApp();
  addBurger();
  userEvent.click(screen.getByRole("button", { name: "Add Crispy Doughnut to cart" }));
  openCart();

  userEvent.click(dialog().getByRole("button", { name: "Add one Beef Burger" }));
  expect(dialog().getByText("$49.18")).toBeInTheDocument();

  userEvent.click(dialog().getByRole("button", { name: "Remove one Beef Burger" }));
  expect(dialog().getByText("$29.49")).toBeInTheDocument();

  userEvent.click(dialog().getByRole("button", { name: "Remove one Beef Burger" }));
  expect(dialog().queryByText("Beef Burger")).toBeNull();
  expect(dialog().getByText("Crispy Doughnut")).toBeInTheDocument();
  expect(dialog().getAllByText("$9.80")).toHaveLength(2);

  userEvent.click(dialog().getByRole("button", { name: "Remove one Crispy Doughnut" }));
  expect(dialog().getByText("Your cart is empty.")).toBeInTheDocument();
  expect(dialog().queryByRole("button", { name: "Checkout" })).toBeNull();
  await waitFor(() => expect(JSON.parse(localStorage.getItem(storageKey))).toEqual({}));
});

test("filters the menu and adds the selected quantity", () => {
  renderApp();
  userEvent.click(screen.getByRole("button", { name: "Burgers" }));
  expect(screen.getByRole("button", { name: "Burgers" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText("2 dishes")).toBeInTheDocument();
  expect(screen.queryByText("Crispy Doughnut")).toBeNull();

  fireEvent.change(screen.getByRole("spinbutton", { name: "Quantity for Beef Burger" }), { target: { value: "3" } });
  addBurger();
  expect(screen.getByRole("button", { name: "Cart, 3 items" })).toBeInTheDocument();
});

test("restores cart quantities and ignores obsolete items in browser storage", () => {
  localStorage.setItem(storageKey, JSON.stringify({ b3: 2, b5: 0, obsolete: 16 }));
  renderApp();
  expect(screen.getByRole("button", { name: "Cart, 2 items" })).toBeInTheDocument();
  openCart();
  expect(dialog().getAllByText("$39.38")).toHaveLength(2);
  expect(dialog().getAllByRole("listitem")).toHaveLength(1);
});

test("requires delivery details, shows a demo confirmation, and clears the cart", async () => {
  renderApp();
  addBurger();
  openCart();
  userEvent.click(dialog().getByRole("button", { name: "Checkout" }));
  userEvent.click(dialog().getByRole("radio", { name: "Delivery" }));
  fireEvent.change(dialog().getByLabelText("Full name"), { target: { value: "Sample Customer" } });
  fireEvent.change(dialog().getByLabelText("Email address"), { target: { value: "sample@example.com" } });
  userEvent.click(dialog().getByRole("button", { name: "Place demo order" }));
  expect(dialog().getByRole("heading", { name: "Checkout" })).toBeInTheDocument();

  fireEvent.change(dialog().getByLabelText("Delivery address"), { target: { value: "12 Sample Street" } });
  userEvent.click(dialog().getByRole("button", { name: "Place demo order" }));

  expect(dialog().getByRole("heading", { name: "Order complete" })).toBeInTheDocument();
  expect(dialog().getByText(/Delivery .* 1 item .* \$19\.69/)).toBeInTheDocument();
  await waitFor(() => expect(JSON.parse(localStorage.getItem(storageKey))).toEqual({}));

  userEvent.click(dialog().getByRole("button", { name: "Back to the menu" }));
  expect(screen.getByRole("button", { name: "Cart, 0 items" })).toHaveFocus();
});

test("allows pickup and keeps entered details when reviewing the cart", () => {
  renderApp();
  addBurger();
  openCart();
  userEvent.click(dialog().getByRole("button", { name: "Checkout" }));
  expect(dialog().getByRole("radio", { name: "Pickup" })).toBeChecked();
  expect(dialog().queryByLabelText("Delivery address")).toBeNull();
  fireEvent.change(dialog().getByLabelText("Full name"), { target: { value: "Sample Customer" } });
  fireEvent.change(dialog().getByLabelText("Email address"), { target: { value: "sample@example.com" } });

  userEvent.click(dialog().getByRole("button", { name: "Back to cart" }));
  userEvent.click(dialog().getByRole("button", { name: "Checkout" }));
  expect(dialog().getByLabelText("Full name")).toHaveValue("Sample Customer");
  userEvent.click(dialog().getByRole("button", { name: "Place demo order" }));

  expect(dialog().getByText(/Pickup .* 1 item/)).toBeInTheDocument();
});

test("opens and closes the cart with keyboard focus restored", () => {
  renderApp();
  openCart();
  expect(dialog().getByRole("heading", { name: "Your cart" })).toHaveFocus();
  fireEvent.keyDown(document.activeElement, { key: "Tab", shiftKey: true });
  expect(dialog().getByRole("button", { name: "Back to the menu" })).toHaveFocus();
  fireEvent.keyDown(document.activeElement, { key: "Tab" });
  expect(dialog().getByRole("button", { name: "Close cart" })).toHaveFocus();
  fireEvent.keyDown(document.activeElement, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByRole("button", { name: "Cart, 0 items" })).toHaveFocus();
});

