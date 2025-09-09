// src/components/Navbar.jsx
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white shadow p-4 flex justify-center gap-6">
      <Link to="/" className="text-blue-600 hover:underline">🏠 Products</Link>
    </nav>
  );
}
