import React, { useContext } from "react";
import { GroceryContext } from "../context/GroceryContext";
import { TextField, MenuItem, Stack } from "@mui/material";

const SearchFilterBar = () => {
  const {
    search,
    setSearch,
    sortOrder,
    setSortOrder,
    categoryFilter,
    setCategoryFilter,
  } = useContext(GroceryContext);

  return (
    <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
      <TextField
        label="Search Item"
        size="small"
        value={search}
        sx={{ width: 150 }}
        onChange={(e) => setSearch(e.target.value)}
      />

      <TextField
        select
        size="small"
        label="Sort"
        value={sortOrder}
        sx={{ width: 150 }}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <MenuItem value="none">None</MenuItem>
        <MenuItem value="low-high">Low → High</MenuItem>
        <MenuItem value="high-low">High → Low</MenuItem>
      </TextField>

      <TextField
        select
        label="Category"
        size="small"
        value={categoryFilter}
        sx={{ width: 150 }}
        onChange={(e) => setCategoryFilter(e.target.value)}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Fruits">Fruits</MenuItem>
        <MenuItem value="Vegetables">Vegetables</MenuItem>
        <MenuItem value="Other">Other</MenuItem>
      </TextField>
    </Stack>
  );
};

export default SearchFilterBar;
