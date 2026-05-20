import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import TemporaryDrawer from "./components/Drawer_Left_Menu/Drawer";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TemporaryDrawer />
  </StrictMode>
);
