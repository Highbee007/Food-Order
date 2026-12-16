import classes from "./Cart.module.css";

export default function Checkout({ details, onChange, onSubmit }) {
  const delivery = details.fulfillment === "delivery";

  function update(event) {
    const { name, value } = event.target;
    onChange((previous) => ({ ...previous, [name]: value }));
  }

  function submit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    onSubmit();
  }

  return (
    <form className={classes.checkout} id="checkout-form" onSubmit={submit}>
      <p className={classes.preview}>Demo checkout. Try the ordering flow with sample details.</p>
      <fieldset>
        <legend>How would you like your order?</legend>
        <div className={classes.fulfillment}>
          {["pickup", "delivery"].map((choice) => (
            <label key={choice}>
              <input
                type="radio"
                name="fulfillment"
                value={choice}
                checked={details.fulfillment === choice}
                onChange={update}
              />
              {choice === "pickup" ? "Pickup" : "Delivery"}
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Full name
        <input name="name" autoComplete="name" required pattern={String.raw`.*\S.*`} value={details.name} onChange={update} />
      </label>
      <label>
        Email address
        <input name="email" type="email" autoComplete="email" required value={details.email} onChange={update} />
      </label>
      {delivery && (
        <label>
          Delivery address
          <input name="address" autoComplete="street-address" required pattern={String.raw`.*\S.*`} value={details.address} onChange={update} />
        </label>
      )}
    </form>
  );
}

