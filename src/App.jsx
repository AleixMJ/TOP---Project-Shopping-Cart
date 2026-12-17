import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);

  const addItem = (product, quantity) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === product.id
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry,
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  return (
    <>
      <Navbar />
      <Outlet context={{ cart, addItem }} />
    </>
  );
}
