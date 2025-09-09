// src/pages/ProductList.jsx
import ProductCard from '../components/ProductCard';

const products = [
  { id: 1, name: 'Laptop', price: '$999', description: 'High-performance laptop' },
  { id: 2, name: 'Smartphone', price: '$499', description: 'Latest model smartphone' },
  { id: 3, name: 'Headphones', price: '$199', description: 'Noise-cancelling headphones' },
];

export default function ProductList() {
  return (
    <div className="max-w-4xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
