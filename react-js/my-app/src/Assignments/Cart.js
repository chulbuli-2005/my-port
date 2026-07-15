import React from 'react'

const Cart = () => {
    const cart = [
    { id: 1, item: "Shoes", qty: 2, price: 1500 },
    { id: 2, item: "Bag", qty: 1, price: 1200 },
    { id: 3, item: "Watch", qty: 3, price: 2500 },
  ];
  const grandTotal = cart.reduce(
    (sum, item) => sum + item.qty * item.price,0
  );
  return (
    <div>
      <h2>Shopping Cart</h2>
      {cart.map((c) => (
        <p key={c.id}>
          {c.item} | Qty: {c.qty} | Price: ₹{c.price} | Total: ₹
          {c.qty * c.price}
        </p>
      ))}
      <h3>Grand Total: ₹{grandTotal}</h3>
    </div>
  )
}

export default Cart
