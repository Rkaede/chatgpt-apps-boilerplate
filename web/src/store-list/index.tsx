import React from "react";
import { createRoot } from "react-dom/client";
import { StoreList } from "./StoreList";
import "../index.css";

const container = document.getElementById("store-list-root");
if (container) {
  const root = createRoot(container);
  root.render(<StoreList />);
}
