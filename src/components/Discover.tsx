import { motion } from 'motion/react';

export default function Discover() {
  return (
    <div className="bg-ivory pb-20">
      {/* Hero */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[80vh] w-full overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-16 left-16 text-white max-w-2xl">
          <span className="text-sm tracking-[0.2em] uppercase text-gold">Today's Discovery</span>
          <h1 className="text-6xl font-serif mt-4">The Indigo Secrets of the Thar Desert</h1>
          <p className="mt-6 text-lg opacity-90">Explore the 14th-century dabu printing technique where mud meets moonlight to create depth.</p>
        </div>
      </motion.section>

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-8 mt-20">
        <h2 className="text-4xl font-serif text-charcoal mb-12">Continue Your Journey</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div whileHover={{ y: -10 }} className="bg-sand p-8 rounded-card">
            <h3 className="text-xl font-serif text-charcoal mb-4">Ayurveda of Spices</h3>
            <p className="text-charcoal/70">A 12-part series on ancient healing.</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
