# Highbee Takeout

Highbee Takeout is a React takeout storefront with a filterable menu, a cart that survives a refresh, and a demo checkout for pickup or delivery.

## Run locally

```sh
npm ci
npm start
```

Run `npm test -- --watchAll=false` for the cart and checkout tests. Run `npm run build` to create a production bundle in `build/`.

## Menu and checkout

Edit the menu, prices in USD cents, and categories in `src/component/Meals/menu.js`. The browser stores cart item IDs and quantities. Checkout uses sample customer details in memory and clears the cart when the demo order is complete.

For live ordering, confirm the actual menu and pricing, then connect checkout to the restaurant's order system. Order validation, fulfillment, and any payment integration belong on the server.

## GitHub Pages

The project is configured for the `/Food-Order/` path. With write access to the repository, run `npm run deploy` to build and publish to its `gh-pages` branch. Set the repository's Pages source to that branch and verify the menu, cart, and checkout at the public URL.

