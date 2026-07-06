function Shop({ addToCart }) {
  const products = [
    { id: 1, name: "Shoes" },
    { id: 2, name: "Watch" },
    { id: 3, name: "Phone" },
  ];

  return (
    <div>
      <h1>🛒 Shop Page</h1>

      {products.map((item) => (
        <div key={item.id} style={{ margin: "10px 0" }}>
          <h3>{item.name}</h3>
          <button onClick={() => addToCart(item)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Shop;