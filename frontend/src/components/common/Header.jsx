import React from "react";
import TopBar from "../layout/TopBar";
import NavBar from "./NavBar";

function Header() {
  return (
    <header className="border-b border-gray-300">
      {/* Top Bar */}
      <TopBar />
      {/* Nav Bar */}
      <NavBar />
      {/* Cart Drawer */}
    </header>
  );
}

export default Header;
