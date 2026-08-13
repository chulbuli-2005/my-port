import React from 'react'
import React, { useState, useCallback } from "react";

const Item = React.memo(({ item, toggleFavorite }) => {
  console.log("Rendering:", item.name);
  return (
    <div>
      {item.name}
      <button onClick={() => toggleFavorite(item.id)}>
        {item.favorite ? "⭐" : "☆"}
      </button>
    </div>
  );
});

export default function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Movie 1", favorite: false },
    { id: 2, name: "Movie 2", favorite: false },
  ]);

  const toggleFavorite = useCallback((id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, favorite: !item.favorite } : item
      )
    );
  }, []);

  return (
    <>
      {items.map((item) => (
        <Item key={item.id} item={item} toggleFavorite={toggleFavorite} />
      ))}
    </>
  );
}
