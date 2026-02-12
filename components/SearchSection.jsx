"use client";

import { useState } from "react";
import "./SearchSection.css";
import ProductCard from "./ProductCard";

const SearchSection = ({ products }) => {
  // 1. State үүсгэх
  const [searchTerm, setSearchTerm] = useState("");

  // 2. Хайлтын утга өөрчлөгдөх үед ажиллах функц
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  // 3. Өгөгдлийг шүүж харуулах (Filter logic)
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Бүтээгдэхүүн хайх..."
        className="search-input"
        value={searchTerm}
        onChange={handleSearch}
      />

      <div className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))
        ) : (
          <p className="no-result">Ийм бүтээгдэхүүн олдсонгүй.</p>
        )}
      </div>
    </div>
  );
};

export default SearchSection;
