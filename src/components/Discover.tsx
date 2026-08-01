export default function Discover() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl serif text-charcoal mb-8">Discover</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-card shadow-sm border border-gray-100 overflow-hidden">
          <div className="h-48 bg-sand"></div>
          <div className="p-6">
            <h2 className="text-xl serif text-charcoal mb-2">Today's Hidden Treasure</h2>
            <p className="text-charcoal opacity-70">Explore the fascinating story of ancient spices.</p>
          </div>
        </div>
        <div className="bg-white rounded-card shadow-sm border border-gray-100 overflow-hidden">
          <div className="h-48 bg-sand"></div>
          <div className="p-6">
            <h2 className="text-xl serif text-charcoal mb-2">Featured Herbs</h2>
            <p className="text-charcoal opacity-70">Uncover the medicinal power of local flora.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
