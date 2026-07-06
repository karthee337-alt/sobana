function Cart({ cart = [] }) {
  return (
    <div>
      <h1>🧺 Cart Page</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item, index) => (
          <p key={index}>🛍️ {item.name}</p>
        ))
      )}
    </div>
  );
}

export default Cart;