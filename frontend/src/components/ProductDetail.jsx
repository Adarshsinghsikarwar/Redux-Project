import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { asyncGetProduct, asyncUpdateProduct, asyncDeleteProduct } from "../store/actions/productActions";
import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";
import { formatPrice } from "../utils/formatters";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get current user to check for admin status
  const { user } = useSelector((state) => state.user);

  // ✅ Hooks handle all business logic
  const { addToCart } = useCart();
  const { isWishlisted, addToWishlist, removeFromWishlist } = useWishlist();
  const wishlisted = isWishlisted(Number(id) || id);

  // Try Redux first, fall back to API
  const productFromStore = useSelector((state) =>
    state.products.products.find((p) => String(p.id) === String(id)),
  );
  const [product, setProduct] = useState(productFromStore || null);
  const [loading, setLoading] = useState(!productFromStore);

  // Admin Form State
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });

  useEffect(() => {
    if (productFromStore) {
      setProduct(productFromStore);
      setEditForm({
        title: productFromStore.title,
        price: productFromStore.price,
        description: productFromStore.description,
        category: productFromStore.category,
        image: productFromStore.image,
      });
      setLoading(false);
      return;
    }
    const fetchProduct = async () => {
      const result = await dispatch(asyncGetProduct(id));
      if (result) {
        setProduct(result);
        setEditForm({
          title: result.title,
          price: result.price,
          description: result.description,
          category: result.category,
          image: result.image,
        });
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id, productFromStore]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-lg">
        Loading...
      </div>
    );

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400 text-lg">
        Product not found.
      </div>
    );

  const handleWishlist = () =>
    wishlisted ? removeFromWishlist(product.id) : addToWishlist(product);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updated = await dispatch(asyncUpdateProduct(id, editForm));
    if (updated) {
      setProduct(updated);
      setIsEditing(false);
      alert("Product updated successfully!");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const success = await dispatch(asyncDeleteProduct(id));
      if (success) {
        alert("Product deleted successfully!");
        navigate("/products");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-12 font-sans">
      <div className="max-w-4xl mx-auto flex justify-between items-center mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-indigo-600 font-semibold hover:underline cursor-pointer bg-transparent border-0"
        >
          ← Back
        </button>

        {user?.isAdmin && (
          <div className="flex gap-4">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-6 rounded-lg transition-colors border-0 cursor-pointer"
            >
              {isEditing ? "Cancel Edit" : "Edit Product"}
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition-colors border-0 cursor-pointer"
            >
              Delete Product
            </button>
          </div>
        )}
      </div>

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200 flex flex-col md:flex-row">
        {/* Image */}
        <div className="bg-gray-100 flex items-center justify-center p-10 md:w-1/2 relative">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-72 object-contain drop-shadow-md"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4 p-8 md:w-1/2">
          {isEditing ? (
            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Title"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                className="p-2 border rounded border-gray-300 focus:border-indigo-500 outline-none"
                required
              />
              <input
                type="number"
                placeholder="Price"
                value={editForm.price}
                onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                className="p-2 border rounded border-gray-300 focus:border-indigo-500 outline-none"
                required
              />
              <textarea
                placeholder="Description"
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                className="p-2 border rounded border-gray-300 focus:border-indigo-500 outline-none"
                rows="4"
                required
              />
              <input
                type="text"
                placeholder="Category"
                value={editForm.category}
                onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                className="p-2 border rounded border-gray-300 focus:border-indigo-500 outline-none"
                required
              />
              <input
                type="text"
                placeholder="Image URL"
                value={editForm.image}
                onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                className="p-2 border rounded border-gray-300 focus:border-indigo-500 outline-none"
                required
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-colors border-0 cursor-pointer"
              >
                Save Changes
              </button>
            </form>
          ) : (
            <>
              <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
                {product.category}
              </span>
              <h1 className="text-2xl font-extrabold text-gray-800 leading-snug">
                {product.title}
              </h1>
              <p className="text-gray-500 text-sm leading-relaxed">
                {product.description}
              </p>
              <p className="text-3xl font-extrabold text-gray-900">
                {formatPrice(product.price)}
              </p>

              <div className="flex gap-3 mt-auto">
                <button
                  onClick={() => addToCart(product)}
                  className="flex-1 cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-colors border-0"
                >
                  🛒 Add to Cart
                </button>
                <button
                  onClick={handleWishlist}
                  className={`flex-1 cursor-pointer font-bold py-3 rounded-xl transition-colors border ${
                    wishlisted
                      ? "bg-pink-50 border-pink-400 text-pink-500 hover:bg-pink-100"
                      : "border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                  }`}
                >
                  {wishlisted ? "❤️ Wishlisted" : "🤍 Save to Wishlist"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};


export default ProductDetail;
