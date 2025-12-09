import React from "react";
import { Box, Card, Typography } from "@mui/material";
import GroceryList from "./components/GroceryList";
import AddItemForm from "./components/AddItemForm";
import PriceSummary from "./components/PriceSummary";
import SearchFilterBar from "./components/SearchFilterBar";
import GroceryProvider from "./context/GroceryContext";

const App = () => {
  return (
    <GroceryProvider>
      <Box display="flex" justifyContent="center" mt={6}>
        <Card sx={{ width: 600, p: 4, borderRadius: 3, boxShadow: 5 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Grocery Shopping List
          </Typography>

          <AddItemForm />
          <SearchFilterBar />

          <Typography variant="h5" sx={{ mt: 3, mb: 2 }}>
            Grocery Items
          </Typography>

          <GroceryList />
          <PriceSummary />
        </Card>
      </Box>
    </GroceryProvider>
  );
};

export default App;
