import ReactDOM from "react-dom/client";
import Shop from "./shopping/Shop";
import "./Ap.css"
import Demo from "./DEmo.jsx"
import { ThemeProvider } from "./shopping/ThemeContext";
import { UserProvider } from "./shopping/UserContext";
import { CartProvider } from "./shopping/CartContext";

ReactDOM.createRoot(document.getElementById("root")).render(
//   <ThemeProvider>
//     <UserProvider>
//       <CartProvider>
//         <Shop />
//       </CartProvider>
//     </UserProvider>
//   </ThemeProvider>
// );

<Demo/>
)