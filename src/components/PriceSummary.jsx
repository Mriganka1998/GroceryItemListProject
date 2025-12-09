import React, { useContext } from "react";
import { GroceryContext } from "../context/GroceryContext";
import { Typography, Button, Stack, TextField } from "@mui/material";

const PriceSummary = () => {
  const {
    selectedTotal,
    discountFromCoupon,
    discountFromTotal,
    finalTotal,
    coupon,
    setCoupon,
    applyCoupon,
    undo,
  } = useContext(GroceryContext);

  return (
    <>
      <Stack spacing={1} sx={{ mt: 3 }}>
        <Typography>Total Selected: ₹{selectedTotal}</Typography>

        <Typography color="success.main">
          Discount (Threshold): -₹{discountFromTotal.toFixed(2)}
        </Typography>

        <Typography color="info.main">
          Coupon Discount: -₹{discountFromCoupon}
        </Typography>

        <Typography variant="h6" fontWeight="bold">
          Final Price: ₹{finalTotal.toFixed(2)}
        </Typography>
      </Stack>
      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
        <TextField
          label="Enter Coupon"
          size="small"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
        />
        <Button variant="contained" onClick={applyCoupon}>
          Apply
        </Button>
      </Stack>

      <Button
        variant="outlined"
        color="secondary"
        sx={{ mt: 2 }}
        onClick={undo}
      >
        Undo Last Action
      </Button>
    </>
  );
};

export default PriceSummary;
