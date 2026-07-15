import React from 'react'

const Products = () => {
     const products = [
    {id:1, name:"Laptop",price:60000},
    {id:2, name:"Phone",price:25000},
    {id:3, name:"Tablet",price:18000 },
    {id:4, name:"TV",price:55000},
  ];

  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => {
        const discount = p.price > 30000 ? p.price * 0.1 : 0;
        const finalPrice = p.price - discount;
        return (
          <p key={p.id}>
            {p.name} | Price: ₹{p.price} |{" "}
            {discount ? "10% Discount" :"No Discount"} | Final Price: ₹{finalPrice}
          </p>
        );
      })}
    </div>
  )
}

export default Products
