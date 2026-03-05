import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { asyncGetProduct } from "../store/actions/productActions";
import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";
import { formatPrice } from "../utils/formatters";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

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

  useEffect(() => {
    if (productFromStore) {
      setProduct(productFromStore);
      setLoading(false);
      return;
    }
    const fetchProduct = async () => {
      const result = await dispatch(asyncGetProduct(id));
      setProduct(result ?? null);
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

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-12 font-sans">
      <button
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-indigo-600 font-semibold hover:underline cursor-pointer bg-transparent border-0"
      >
        ← Back
      </button>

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
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
