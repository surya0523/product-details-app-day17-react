// src/components/ProductCard.jsx
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition duration-200">
      <h2 className="text-xl font-bold mb-2">{product.name}</h2>
      <p className="text-gray-600 mb-2">{product.price}</p>
      <Link
        to={`/product/${product.id}`}
        className="text-blue-500 hover:underline"
      >
        View Details →
      </Link>
    </div>
  );
}
