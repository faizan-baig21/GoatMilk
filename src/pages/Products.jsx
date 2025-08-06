// src/pages/Products.jsx
import React, { useEffect, useState } from 'react';
import WhatsAppButton from '../components/WhatsAppButton';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://api.sheetbest.com/sheets/2d2bb043-a8d1-4a09-ae77-9c90e4ca84fd');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
        setProducts([]);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <div className="container mt-5 mb-5">
        <h1 className="text-center mb-4">Our Milk Products</h1>
        <div className="row justify-content-center">
          {products.length ? (
            products.map((product, idx) => (
              <div className="col-md-4 mb-4" key={idx}>
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            <p className="text-center text-muted">No products added yet. Please check back later.</p>
          )}
        </div>
      </div>
      <WhatsAppButton />
    </>
  );
};

export default Products;
