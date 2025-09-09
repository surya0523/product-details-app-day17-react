// src/pages/ProductDetails.jsx
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

const mockProducts = [
  { id: 1, name: 'Laptop', price: '$999', description: 'High-performance laptop with 16GB RAM and SSD.' },
  { id: 2, name: 'Smartphone', price: '$499', description: 'Latest model with AMOLED display and 5G.' },
  { id: 3, name: 'Headphones', price: '$199', description: 'Noise-cancelling over-ear headphones with Bluetooth.' },
];

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const found = mockProducts.find((p) => p.id === parseInt(id));
    setProduct(found);
  }, [id]);

  if (!product) {
    return <p className="text-center mt-10 text-red-500">Product not found.</p>;
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">{product.name}</h1>
      <p className="text-gray-700 mb-2">{product.description}</p>
      <p className="text-green-600 font-semibold">{product.price}</p>
    </div>
  );
}
