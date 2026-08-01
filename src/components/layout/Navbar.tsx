import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 glass">
      <Link to="/" className="text-3xl font-bold text-bronze font-serif">V</Link>
      <div className="flex gap-8 text-sm font-medium tracking-wide text-charcoal">
        <Link to="/" className="hover:text-terracotta transition-colors">Discover</Link>
        <Link to="/explore" className="hover:text-terracotta transition-colors">Explore</Link>
        <Link to="/preserve" className="hover:text-terracotta transition-colors">Preserve</Link>
        <Link to="/community" className="hover:text-terracotta transition-colors">Community</Link>
      </div>
    </nav>
  );
}
