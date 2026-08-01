import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-6 border-b border-gray-100 bg-sand">
      <Link to="/" className="text-2xl font-bold text-bronze serif">V</Link>
      <div className="flex gap-8 text-sm font-medium">
        <Link to="/" className="text-terracotta border-b-2 border-terracotta pb-1">Discover</Link>
        <Link to="/explore" className="opacity-60 hover:opacity-100">Explore</Link>
        <Link to="/preserve" className="opacity-60 hover:opacity-100">Preserve</Link>
        <Link to="/community" className="opacity-60 hover:opacity-100">Community</Link>
        <Link to="/your-museum" className="opacity-60 hover:opacity-100">Your Museum</Link>
      </div>
    </nav>
  );
}
