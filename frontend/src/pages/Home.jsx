import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncGetProducts } from "../store/actions/productActions";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);

  useEffect(() => {
    dispatch(asyncGetProducts());
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-12 font-sans">
      {/* Page header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 m-0">
          Explore Products
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          {products?.length} items available
        </p>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6 max-w-6xl mx-auto">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
