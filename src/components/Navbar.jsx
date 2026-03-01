import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

function Navbar() {
  const { cart, favorites, user } = useStore();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const favoritesCount = favorites.length;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">B Beauty</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/favorites">Favorites {favoritesCount > 0 && <span className="badge">{favoritesCount}</span>}</Link>
          <Link to="/cart">Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}</Link>
          {user ? (
            <Link to="/account">Account</Link>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
