import React, { useState, useEffect } from "react";

const API_URL = "http://localhost:8080/orders";

export default function OrderApp() {
  const [orders, setOrders] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  // Load all orders
  const fetchOrders = async () => {
    const response = await fetch(`${API_URL}/all`);
    const data = await response.json();
    setOrders(data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Add order
  const addOrder = async () => {
    const newOrder = {
      customerName,
      productName,
      quantity,
      price
    };

    const response = await fetch(`${API_URL}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newOrder)
    });

    if (response.ok) {
      alert("Order Added!");
      setCustomerName("");
      setProductName("");
      setQuantity("");
      setPrice("");
      fetchOrders();
    }
  };

  // Delete order
  const deleteOrder = async (id) => {
    const response = await fetch(`${API_URL}/delete/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      alert("Order Deleted!");
      fetchOrders();
    }
  };

  return (
    <div style={styles.container}>
      <h2>Order Management App</h2>

      {/* Form */}
      <div style={styles.form}>
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={styles.input}
        />

        <input
          type="number"
          placeholder="price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={styles.input}
        />

        <button onClick={addOrder} style={styles.button}>
          Add Order
        </button>
      </div>

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customerName}</td>
              <td>{order.productName}</td>
              <td>{order.quantity}</td>
              <td>{order.price}</td>
              <td>
                <button
                  onClick={() => deleteOrder(order.id)}
                  style={styles.deleteBtn}
                >
                  ❌
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Inline styles
const styles = {
  container: {
    padding: "20px",
    maxWidth: "800px",
    margin: "auto",
    fontFamily: "Arial",
  },
  form: {
    marginBottom: "20px",
  },
  input: {
    marginRight: "10px",
    padding: "8px",
    width: "150px",
  },
  button: {
    padding: "8px 15px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  deleteBtn: {
    backgroundColor: "red",
    padding: "5px",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
};