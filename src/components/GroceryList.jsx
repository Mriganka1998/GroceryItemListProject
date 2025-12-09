import React, { useContext } from "react";
import ItemCard from "./ItemCard";
import { GroceryContext } from "../context/GroceryContext";

const GroceryList = () => {
  const { groceryItems, toggleItemSelection, deleteItem } =
    useContext(GroceryContext);

  return (
    <div>
      {groceryItems.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          toggleItemSelection={toggleItemSelection}
          deleteItem={deleteItem}
        />
      ))}
    </div>
  );
};

export default GroceryList;
