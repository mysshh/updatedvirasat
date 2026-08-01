import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-5 bg-[#FDFCF8]/80 backdrop-blur-md border-b border-gray-100/50">
      <Link to="/" className="text-3xl font-bold text-bronze font-serif tracking-tight">V</Link>
      <div className="flex gap-10 text-[13px] uppercase tracking-widest font-medium text-charcoal/80">
        <Link to="/" className="hover:text-terracotta transition-colors">Discover</Link>
        <Link to="/explore" className="hover:text-terracotta transition-colors">Explore</Link>
        <Link to="/preserve" className="hover:text-terracotta transition-colors">Preserve</Link>
        <Link to="/community" className="hover:text-terracotta transition-colors">Community</Link>
      </div>
    </nav>
  );
}
