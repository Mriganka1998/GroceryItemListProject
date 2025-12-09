import React from "react";
import { Checkbox, IconButton, Typography, Stack, Paper } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const ItemCard = ({ item, toggleItemSelection, deleteItem }) => {
  return (
    <Paper
      elevation={1}
      sx={{
        p: 1.2,
        mb: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1}>
        <Checkbox
          checked={item.selected}
          onChange={() => toggleItemSelection(item.id)}
        />

        <Typography variant="body1">
          {item.name} - ${item.price}
        </Typography>
      </Stack>

      <IconButton
        color="error"
        onClick={() => deleteItem(item.id)}
        size="small"
      >
        <DeleteIcon />
      </IconButton>
    </Paper>
  );
};

export default ItemCard;
