import React, { useState } from 'react';

const products = [
  { id: 1, name: 'Notebook', price: 5, category: 'Stationery' },
  { id: 2, name: 'Pen', price: 1, category: 'Stationery' },
  { id: 3, name: 'Backpack', price: 30, category: 'Bags' },
  { id: 4, name: 'Laptop Sleeve', price: 25, category: 'Bags' },
  { id: 5, name: 'Smartphone', price: 300, category: 'Electronics' },
  { id: 6, name: 'Headphones', price: 50, category: 'Electronics' },
];

const categories = ['All', 'Stationery', 'Bags', 'Electronics'];

function ProductListWithCategoryFilter() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div>
      <h2>Product List</h2>

      <label htmlFor="categoryFilter">Filter by Category: </label>
      <select
        id="categoryFilter"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <ul>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <li key={product.id}>
              {product.name} - ${product.price} ({product.category})
            </li>
          ))
        ) : (
          <li>No products found in this category.</li>
        )}
      </ul>
    </div>
  );
}

export default ProductListWithCategoryFilter;