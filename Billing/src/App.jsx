import { useState } from "react";
import ProductList from "./components/ProductList";
import Bill from "./components/Bill";
import products from "./data/products";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  // 🧑‍💼 Customer state
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const addToCart = (product) => {
    const exist = cart.find(item => item.id === product.id);

    if (exist) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQty = (id, qty) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, qty: Number(qty) } : item
    ));
  };

  // 🧑‍💼 Handle customer input
  const handleCustomerChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="app">
      <h1>🧾 Billing Software</h1>

      {/* 🧑‍💼 Customer Form */}
      <div className="customer-form">
        <h2>Customer Details</h2>

        <input
          name="name"
          placeholder="Customer Name"
          value={customer.name}
          onChange={handleCustomerChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={customer.phone}
          onChange={handleCustomerChange}
        />

        <input
          name="address"
          placeholder="Address"
          value={customer.address}
          onChange={handleCustomerChange}
        />
      </div>

      <div className="container">
        <ProductList products={products} addToCart={addToCart} />
        <Bill cart={cart} customer={customer} removeItem={removeItem} updateQty={updateQty} />
      </div>
    </div>
  );
}

export default App;