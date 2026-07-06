import { motion } from "framer-motion";

function ProductList({ products, addToCart }) {
  return (
    <div className="products">
      <h2>🛒 Products</h2>

      {products.map(product => (
        <motion.div
          key={product.id}
          className="card"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <h3>{product.name}</h3>
          <p>₹{product.price}</p>
          <button onClick={() => addToCart(product)}>
            Add to Bill
          </button>
        </motion.div>
      ))}
    </div>
  );
}

export default ProductList;