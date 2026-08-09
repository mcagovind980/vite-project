import {useContext} from "react";

import {ThemeContext} from "./ThemeContext";
import {UserContext} from "./UserContext";
import {CartContext} from "./CartContext";


function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user } = useContext(UserContext);
  const { cart } = useContext(CartContext);

  return (
    <nav>
      <h2>Shopping Cart</h2>

      <h3>Welcome {user.name}</h3>

      <h3>Cart ({cart.length})</h3>

      <button onClick={toggleTheme}>
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </nav>
  );
}

export default Navbar;