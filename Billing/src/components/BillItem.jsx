import { motion } from "framer-motion";

function BillItem({ item, removeItem, updateQty }) {
  return (
    <motion.div
      className="bill-item"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
    >
      <p>{item.name}</p>

      <input
        type="number"
        value={item.qty}
        min="1"
        onChange={(e) => updateQty(item.id, e.target.value)}
      />

      <p>₹{item.price * item.qty}</p>

      <button onClick={() => removeItem(item.id)}>❌</button>
    </motion.div>
  );
}

export default BillItem;