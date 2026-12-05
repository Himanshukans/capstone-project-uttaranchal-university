import TopBar from "../layout/TopBar";
import NavBar from "./NavBar";

function Header() {
  return (
    <header className="border-b border-gray-300">
      <TopBar />
      <NavBar />
    </header>
  );
}

export default Header;
