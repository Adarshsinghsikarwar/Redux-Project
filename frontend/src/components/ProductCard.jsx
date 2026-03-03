import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { asyncAddToCart } from "../store/actions/userActions";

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

  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/profile/signin");
      return;
    }
    dispatch(asyncAddToCart(product));
  };

  const handleMoreInfo = (e) => {
    e.preventDefault();
    navigate(`/product/${product.id}`);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="flex flex-col bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200 transition-transform duration-500 hover:scale-95 cursor-pointer"
    >
      <div className="h-48 bg-gray-100 flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-40 max-w-[85%] object-contain"
        />
      </div>

      <div className="flex flex-col flex-1 gap-2 p-4">
        {/* Category */}
        <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
          {product.category || "General"}
        </span>

        {/* Title */}
        <h2 className="text-gray-800 text-sm font-bold leading-snug line-clamp-2">
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Stars */}
        <StarRating rating={rating} />

        {/* Price */}
        <p className="text-xl font-extrabold text-gray-900 mt-1">
          ${product.price}
        </p>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto">
          <button
            onClick={handleAddToCart}
            className="flex-1 cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 rounded-lg transition-colors duration-200"
          >
            🛒 Add to Cart
          </button>
          <button
            onClick={handleMoreInfo}
            className="flex-1 cursor-pointer border border-indigo-600 text-indigo-600 hover:bg-indigo-50 text-xs font-bold py-2 rounded-lg transition-colors duration-200"
          >
            More Info
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
