import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getSweets,
  searchSweets,
  purchaseSweet,
  createSweet,
  updateSweet,
  deleteSweet,
  restockSweet,
} from "../services/api";

export default function Sweets() {
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [searchName, setSearchName] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingSweet, setEditingSweet] = useState(null);
  const [restockingSweet, setRestockingSweet] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
  });
  const [restockQuantity, setRestockQuantity] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      setIsAdmin(user.is_admin || false);
    }
    loadSweets();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [sweets, searchName, searchCategory, minPrice, maxPrice]);

  const loadSweets = async () => {
    try {
      const data = await getSweets();
      setSweets(data);
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.clear();
        navigate("/login");
      }
    }
  };

  const applyFilters = async () => {
    if (!searchName && !searchCategory && !minPrice && !maxPrice) {
      setFilteredSweets(sweets);
      return;
    }

    try {
      const params = {};
      if (searchName) params.name = searchName;
      if (searchCategory) params.category = searchCategory;
      if (minPrice) params.min_price = parseFloat(minPrice);
      if (maxPrice) params.max_price = parseFloat(maxPrice);

      const data = await searchSweets(params);
      setFilteredSweets(data);
    } catch (error) {
      console.error("Search error:", error);
      setFilteredSweets([]);
    }
  };

  const handlePurchase = async (id) => {
    try {
      await purchaseSweet(id);
      await loadSweets();
    } catch (error) {
      alert(error.response?.data?.detail || "Purchase failed");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity),
      };

      if (editingSweet) {
        await updateSweet(editingSweet.id, data);
      } else {
        await createSweet(data);
      }

      setShowAddForm(false);
      setEditingSweet(null);
      setFormData({ name: "", category: "", price: "", quantity: "" });
      await loadSweets();
    } catch (error) {
      alert(error.response?.data?.detail || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this sweet?")) return;

    try {
      await deleteSweet(id);
      await loadSweets();
    } catch (error) {
      alert(error.response?.data?.detail || "Delete failed");
    }
  };

  const handleRestock = async (id) => {
    if (!restockQuantity || parseInt(restockQuantity) <= 0) {
      alert("Please enter a valid quantity");
      return;
    }

    try {
      await restockSweet(id, parseInt(restockQuantity));
      setRestockingSweet(null);
      setRestockQuantity("");
      await loadSweets();
    } catch (error) {
      alert(error.response?.data?.detail || "Restock failed");
    }
  };

  const startEdit = (sweet) => {
    setEditingSweet(sweet);
    setFormData({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price.toString(),
      quantity: sweet.quantity.toString(),
    });
    setShowAddForm(true);
  };

  const cancelForm = () => {
    setShowAddForm(false);
    setEditingSweet(null);
    setFormData({ name: "", category: "", price: "", quantity: "" });
  };

  const displaySweets = filteredSweets.length > 0 ? filteredSweets : sweets;

  return (
    <div className="sweets-container">
      <div className="sweets-header">
        <h2>Sweet Shop</h2>
        <button
          className="logout-btn"
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
        >
          Logout
        </button>
      </div>

      <div className="search-section">
        <h3>Search & Filter</h3>
        <div className="search-filters">
          <input
            type="text"
            placeholder="Search by name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Filter by category..."
            value={searchCategory}
            onChange={(e) => setSearchCategory(e.target.value)}
          />
          <input
            type="number"
            placeholder="Min price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            min="0"
            step="0.01"
          />
          <input
            type="number"
            placeholder="Max price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            min="0"
            step="0.01"
          />
          <button onClick={() => {
            setSearchName("");
            setSearchCategory("");
            setMinPrice("");
            setMaxPrice("");
          }}>
            Clear Filters
          </button>
        </div>
      </div>

      {isAdmin && (
        <div className="admin-section">
          <button
            className="add-btn"
            onClick={() => {
              setShowAddForm(!showAddForm);
              if (showAddForm) cancelForm();
            }}
          >
            {showAddForm ? "Cancel" : "Add New Sweet"}
          </button>

          {showAddForm && (
            <form className="sweet-form" onSubmit={handleSubmit}>
              <h3>{editingSweet ? "Edit Sweet" : "Add New Sweet"}</h3>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Category"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                required
              />
              <input
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                min="0"
                step="0.01"
                required
              />
              <input
                type="number"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={(e) =>
                  setFormData({ ...formData, quantity: e.target.value })
                }
                min="0"
                required
              />
              <div className="form-buttons">
                <button type="submit">
                  {editingSweet ? "Update" : "Create"}
                </button>
                <button type="button" onClick={cancelForm}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      <div className="sweets-grid">
        {displaySweets.length === 0 ? (
          <p className="no-sweets">No sweets found</p>
        ) : (
          displaySweets.map((sweet) => (
            <div key={sweet.id} className="sweet-card">
              <div className="sweet-info">
                <h3>{sweet.name}</h3>
                <p className="category">{sweet.category}</p>
                <p className="price">${sweet.price.toFixed(2)}</p>
                <p className="quantity">
                  In Stock: {sweet.quantity}
                  {sweet.quantity === 0 && (
                    <span className="out-of-stock"> (Out of Stock)</span>
                  )}
                </p>
              </div>
              <div className="sweet-actions">
                <button
                  className="purchase-btn"
                  disabled={sweet.quantity === 0}
                  onClick={() => handlePurchase(sweet.id)}
                >
                  Buy
                </button>
                {isAdmin && (
                  <div className="admin-actions">
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(sweet)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(sweet.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="restock-btn"
                      onClick={() => setRestockingSweet(sweet.id)}
                    >
                      Restock
                    </button>
                  </div>
                )}
              </div>
              {isAdmin && restockingSweet === sweet.id && (
                <div className="restock-form">
                  <input
                    type="number"
                    placeholder="Quantity to add"
                    value={restockQuantity}
                    onChange={(e) => setRestockQuantity(e.target.value)}
                    min="1"
                  />
                  <button onClick={() => handleRestock(sweet.id)}>Add</button>
                  <button onClick={() => {
                    setRestockingSweet(null);
                    setRestockQuantity("");
                  }}>
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
