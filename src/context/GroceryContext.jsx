import React, { createContext, useState, useMemo, useEffect } from "react";

export const GroceryContext = createContext();

const GroceryProvider = ({ children }) => {
  const defaultItems = [
    { id: 1, name: "Apple", price: 100, category: "Fruits", selected: false },
    { id: 2, name: "Banana", price: 50, category: "Fruits", selected: false },
    {
      id: 3,
      name: "Carrot",
      price: 75,
      category: "Vegetables",
      selected: false,
    },
  ];

  const [groceryItems, setGroceryItems] = useState(() => {
    const saved = localStorage.getItem("groceryItems");
    return saved ? JSON.parse(saved) : defaultItems;
  });

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("none");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [coupon, setCoupon] = useState("");
  const [discountFromCoupon, setDiscountFromCoupon] = useState(0);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    localStorage.setItem("groceryItems", JSON.stringify(groceryItems));
  }, [groceryItems]);

  const undo = () => {
    if (history.length === 0) return;
    const last = history.pop();
    if (last.type === "add") {
      setGroceryItems((prev) => prev.filter((i) => i.id !== last.item.id));
    }
    if (last.type === "delete") {
      setGroceryItems((prev) => [...prev, last.item]);
    }
    setHistory([...history]);
  };

  const addItem = (name, price, category) => {
    if (!name || !price) return;
    const newItem = {
      id: groceryItems.length + 1,
      name,
      price: parseFloat(price),
      category,
      selected: false,
    };
    setHistory((prev) => [...prev, { type: "add", item: newItem }]);
    setGroceryItems((prev) => [...prev, newItem]);
  };

  const deleteItem = (id) => {
    const item = groceryItems.find((i) => i.id === id);
    setHistory((prev) => [...prev, { type: "delete", item }]);
    setGroceryItems((prev) => prev.filter((i) => i.id !== id));
  };
  const toggleItemSelection = (id) => {
    setGroceryItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const filteredItems = useMemo(() => {
    return groceryItems
      .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
      .filter((item) =>
        categoryFilter === "All" ? true : item.category === categoryFilter
      )
      .sort((a, b) => {
        if (sortOrder === "low-high") return a.price - b.price;
        if (sortOrder === "high-low") return b.price - a.price;
        return 0;
      });
  }, [groceryItems, search, sortOrder, categoryFilter]);

  const selectedTotal = filteredItems
    .filter((item) => item.selected)
    .reduce((total, item) => total + item.price, 0);

  const discountFromTotal = useMemo(() => {
    if (selectedTotal >= 1000) return selectedTotal * 0.1;
    if (selectedTotal >= 500) return selectedTotal * 0.05;
    return 0;
  }, [selectedTotal]);

  const applyCoupon = () => {
    if (coupon === "SAVE10") setDiscountFromCoupon(selectedTotal * 0.1);
    else if (coupon === "FLAT50") setDiscountFromCoupon(50);
    else setDiscountFromCoupon(0);
  };

  const finalTotal = selectedTotal - discountFromTotal - discountFromCoupon;

  return (
    <GroceryContext.Provider
      value={{
        groceryItems: filteredItems,
        addItem,
        deleteItem,
        toggleItemSelection,
        search,
        setSearch,
        sortOrder,
        setSortOrder,
        categoryFilter,
        setCategoryFilter,
        coupon,
        setCoupon,
        applyCoupon,
        discountFromCoupon,
        discountFromTotal,
        selectedTotal,
        finalTotal,
        undo,
      }}
    >
      {children}
    </GroceryContext.Provider>
  );
};

export default GroceryProvider;
