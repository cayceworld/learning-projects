import React from "react";
import { useMemo, useState } from "react";

// Task: Expensive Filter and Transform
// Write a component that:
// ✅ Accepts a list of products (name, price, category)
// ✅ Has a select input to filter by category
// ✅ useMemo should be used to:
//    - Filter products by category
//    - Sort them alphabetically by name
//    - Format each as a string: "ProductName ($Price)"

// Example Usage:
// <FilteredProductList products={[{name: "Apple", price: 1.2, category: "Fruit"}, ...]} />

interface Product {
  name: string;
  price: number;
  category: string;
}

type ProductsProp = {
  products: Product[];
};

function getCategories(products: Product[]) {
  const categories = new Set(products.map((product) => product.category));
  return Array.from(categories).sort();
}

export default function FilteredProductList({ products }: ProductsProp) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProducts = useMemo(() => {
    return selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);
  }, [selectedCategory, products]);

  return (
    <>
      <label htmlFor="category">Filter by category: </label>
      <select
        id="category"
        onChange={(e) => setSelectedCategory(e.target.value)}
        value={selectedCategory}
      >
        <option>All</option>
        {getCategories(products).map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <ul>
        {filteredProducts.map((product) => (
          <li key={product.price + product.name}>
            Name: {product.name}, Price: {product.price}, Category:
            {product.category}
          </li>
        ))}
      </ul>
    </>
  );
}
