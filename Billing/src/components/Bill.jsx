import BillItem from "./BillItem";
import { AnimatePresence } from "framer-motion";

function Bill({ cart, customer, removeItem, updateQty }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="bill">
      <h2>🧾 Bill Summary</h2>

      {/* 🧑‍💼 Customer Info */}
      <div className="customer-box">
        <h3>Customer Info</h3>
        <p><b>Name:</b> {customer.name || "-"}</p>
        <p><b>Phone:</b> {customer.phone || "-"}</p>
        <p><b>Address:</b> {customer.address || "-"}</p>
      </div>

      {cart.length === 0 ? (
        <p>No items added</p>
      ) : (
        <>
          <AnimatePresence>
            {cart.map(item => (
              <BillItem
                key={item.id}
                item={item}
                removeItem={removeItem}
                updateQty={updateQty}
              />
            ))}
          </AnimatePresence>

          <h3>Total: ₹{total}</h3>
        </>
      )}
    </div>
  );
}

export default Bill;