import { useParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import products from "../data";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart, addToFavorites, isInFavorites, removeFromFavorites } = useStore();
  const product = products.find((p) => p.id === Number(id));
  const isFavorite = isInFavorites(product.id);

  if (!product) {
    return <div className="container"><p>Product not found</p></div>;
  }

  const handleFavoriteClick = () => {
    if (isFavorite) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product);
    }
  };

  return (
    <div className="product-details">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="product-description">{product.description}</p>
        <h2 className="product-price">{product.price} SAR</h2>
        
        {product.details && (
          <div className="product-details-list">
            <h4>Product Features:</h4>
            <ul>
              {product.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </div>
        )}
        
        <div className="product-actions">
          <button onClick={() => addToCart(product)}>Add to Cart</button>
          <button 
            onClick={handleFavoriteClick} 
            className={isFavorite ? "fav-active" : ""}
          >
            {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
