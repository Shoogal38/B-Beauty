import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";

function Account() {
  const { user, logout, cart, favorites } = useStore();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  if (!user) {
    return (
      <div className="container">
        <h1>My Account</h1>
        <p>Please login to view your account</p>
        <button onClick={() => navigate("/login")}>Go to Login</button>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSave = () => {
    setEditing(false);
  };

  return (
    <div className="container">
      <h1>My Account</h1>
      <div className="account-section">
        <h2>Profile Information</h2>
        {editing ? (
          <div className="account-form">
            <div className="form-group">
              <label>Name:</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Email:</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button onClick={handleSave}>Save</button>
            <button onClick={() => setEditing(false)} className="cancel-btn">Cancel</button>
          </div>
        ) : (
          <div className="account-info">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <button onClick={() => setEditing(true)}>Edit Profile</button>
          </div>
        )}
      </div>

      <div className="account-section">
        <h2>Account Stats</h2>
        <p>Items in Cart: {cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
        <p>Items in Favorites: {favorites.length}</p>
      </div>

      <div className="account-section">
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
    </div>
  );
}

export default Account;
