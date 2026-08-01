import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export default function Discover() {
  const [dailyDiscovery, setDailyDiscovery] = useState({
    title: "Loading...",
    description: "Curating your daily dose of heritage..."
  });

  useEffect(() => {
    async function fetchCurator() {
        const response = await fetch('/api/curator', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userHistory: ['traditional-printing'] })
        });
        const data = await response.json();
        if (data.suggestion) {
            setDailyDiscovery({
                title: "Curator's Suggestion",
                description: data.suggestion
            });
        }
    }
    fetchCurator();
  }, []);

  return (
    <div className="bg-ivory pb-20">
      {/* Hero */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[85vh] w-full"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        <div className="absolute bottom-20 left-20 max-w-3xl text-white">
          <span className="text-sm tracking-[0.3em] uppercase text-gold font-medium">Today's Discovery</span>
          <h1 className="text-7xl font-serif mt-6 leading-tight">{dailyDiscovery.title}</h1>
          <p className="mt-8 text-xl opacity-90 max-w-2xl font-light">{dailyDiscovery.description}</p>
          <button className="mt-10 px-8 py-4 bg-terracotta text-white rounded-full text-sm uppercase tracking-widest hover:bg-forest transition-colors">Enter Living Museum</button>
        </div>
      </motion.section>

      {/* Heritage Trails Section */}
      <section className="max-w-7xl mx-auto px-10 mt-24">
        <div className="flex items-end justify-between mb-12">
          <h2 className="text-5xl font-serif text-charcoal">Heritage Trails</h2>
          <span className="text-bronze uppercase tracking-widest text-sm hover:underline cursor-pointer">View All Trails</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div whileHover={{ scale: 0.99 }} className="h-[400px] bg-sand rounded-card p-10 flex flex-col justify-end text-charcoal">
            <h3 className="text-3xl font-serif mb-2">Himalayan Healing</h3>
            <p className="opacity-70">A journey through traditional medicinal plants.</p>
          </motion.div>
          <motion.div whileHover={{ scale: 0.99 }} className="h-[400px] bg-forest rounded-card p-10 flex flex-col justify-end text-white">
            <h3 className="text-3xl font-serif mb-2">Ancient Ayurveda</h3>
            <p className="opacity-70">Deep dive into the 5,000-year-old science.</p>
          </motion.div>
        </div>
      </section>
      
      {/* Daily Curiosity Section */}
      <section className="max-w-7xl mx-auto px-10 mt-24">
         <div className="bg-sand rounded-card p-16 flex items-center justify-between">
            <div className="max-w-xl">
                <h2 className="text-4xl font-serif text-charcoal">Daily Curiosity</h2>
                <p className="text-charcoal/70 mt-6 text-lg">Did you know that turmeric was not just a spice in ancient India, but a sacred protector used in purification rituals across the subcontinent?</p>
            </div>
            <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center text-bronze serif text-2xl border border-bronze/20">
                Learn More
            </div>
         </div>
      </section>
    </div>
  );
}
