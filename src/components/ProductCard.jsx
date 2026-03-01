import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

function ProductCard({ product }) {
  const { addToCart, addToFavorites, isInFavorites } = useStore();
  const isFavorite = isInFavorites(product.id);

  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <h3>{product.price} SAR</h3>
      <div className="card-buttons">
        <Link to={`/product/${product.id}`}>
          <button>View Details</button>
        </Link>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
        <button 
          onClick={() => addToFavorites(product)} 
          className={isFavorite ? "fav-active" : ""}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
