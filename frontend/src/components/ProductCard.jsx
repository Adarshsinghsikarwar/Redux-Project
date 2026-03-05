import React from "react";
import { Link } from "react-router-dom";
import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";
import { formatPrice } from "../utils/formatters";

const StarRating = ({ rating = 4 }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((s) => (
      <svg
        key={s}
        width="14"
        height="14"
        viewBox="0 0 20 20"
        fill={s <= rating ? "#f59e0b" : "#d1d5db"}
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const ProductCard = ({ product }) => {
  const rating = product.id % 2 === 0 ? 5 : 4;

  // ✅ All business logic lives in hooks — component stays clean
  const { addToCart } = useCart();
  const { isWishlisted, addToWishlist, removeFromWishlist } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    wishlisted ? removeFromWishlist(product.id) : addToWishlist(product);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="flex flex-col bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200 transition-transform duration-500 hover:scale-95 cursor-pointer no-underline"
    >
      {/* Image */}
      <div className="h-48 bg-gray-100 flex items-center justify-center p-4 relative">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-40 max-w-[85%] object-contain"
        />
        {/* Wishlist heart */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-sm border border-gray-100 cursor-pointer text-base transition-transform hover:scale-110"
          title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          {wishlisted ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 gap-2 p-4">
        <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
          {product.category || "General"}
        </span>
        <h2 className="text-gray-800 text-sm font-bold leading-snug line-clamp-2">
          {product.title}
        </h2>
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
          {product.description}
        </p>
        <StarRating rating={rating} />
        <p className="text-xl font-extrabold text-gray-900 mt-1">
          {formatPrice(product.price)}
        </p>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto">
          <button
            onClick={handleAddToCart}
            className="flex-1 cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 rounded-lg transition-colors duration-200"
          >
            🛒 Add to Cart
          </button>
          <Link
            to={`/product/${product.id}`}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 text-center cursor-pointer border border-indigo-600 text-indigo-600 hover:bg-indigo-50 text-xs font-bold py-2 rounded-lg transition-colors duration-200 no-underline"
          >
            More Info
          </Link>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
