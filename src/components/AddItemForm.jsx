import React, { useState, useContext } from "react";
import { GroceryContext } from "../context/GroceryContext";
import { TextField, Button, Stack, MenuItem } from "@mui/material";

const AddItemForm = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Fruits");
  const { addItem } = useContext(GroceryContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    addItem(name, price, category);
    setName("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction="row" spacing={2} justifyContent="center">
        <TextField
          label="Item Name"
          value={name}
          size="small"
          sx={{ width: 150 }}
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          label="Price"
          value={price}
          size="small"
          type="number"
          sx={{ width: 110 }}
          onChange={(e) => setPrice(e.target.value)}
        />

        <TextField
          select
          label="Category"
          size="small"
          value={category}
          sx={{ width: 150 }}
          onChange={(e) => setCategory(e.target.value)}
        >
          <MenuItem value="Fruits">Fruits</MenuItem>
          <MenuItem value="Vegetables">Vegetables</MenuItem>
          <MenuItem value="Other">Other</MenuItem>
        </TextField>

        <Button variant="contained" type="submit">
          Add
        </Button>
      </Stack>
    </form>
  );
};

export default AddItemForm;
