export default function Preserve() {
  const options = [
    { title: 'Voice Recording', description: 'Preserve oral histories' },
    { title: 'Upload Image', description: 'Analyze plants or crafts' },
    { title: 'Describe Tradition', description: 'Archive stories & recipes' },
  ];

  return (
    <div className="bg-ivory min-h-screen pt-24 px-10">
      <h1 className="text-5xl font-serif text-charcoal mb-6">Preserve History</h1>
      <p className="text-xl text-charcoal/70 mb-16 max-w-2xl font-light">Your contributions help build the world's largest living archive.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {options.map((opt) => (
          <div key={opt.title} className="bg-white border border-gray-100 p-10 rounded-card shadow-sm hover:border-bronze transition-colors cursor-pointer flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-sand rounded-full mb-8" />
            <h3 className="text-2xl font-serif text-charcoal mb-3">{opt.title}</h3>
            <p className="text-charcoal/60">{opt.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
