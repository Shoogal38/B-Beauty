import { useStore } from "../context/StoreContext";
import { Link } from "react-router-dom";

function Favorites() {
  const { favorites, removeFromFavorites, addToCart } = useStore();

  if (favorites.length === 0) {
    return (
      <div className="container">
        <h1>Your Favorites ❤️</h1>
        <p>No favorites yet</p>
        <Link to="/">
          <button>Continue Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Your Favorites ❤️</h1>
      <div className="favorites-grid">
        {favorites.map((item) => (
          <div key={item.id} className="favorite-item">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price} SAR</p>
            <div className="favorite-actions">
              <button onClick={() => addToCart(item)}>Add to Cart</button>
              <button onClick={() => removeFromFavorites(item.id)} className="remove-btn">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
