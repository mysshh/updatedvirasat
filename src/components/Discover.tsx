import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import ChooseJourney from './discover/ChooseJourney';
import HeritageTrail from './discover/HeritageTrail';
import TodayDiscovery from './discover/TodayDiscovery';
import ContinueJourney from './discover/ContinueJourney';
import CuratorRecommendations from './discover/CuratorRecommendations';
import CommunitySpotlight from './discover/CommunitySpotlight';
import TinyDiscovery from './discover/TinyDiscovery';

export default function Discover() {
  const [loading, setLoading] = useState(true);
  const [dailyDiscovery, setDailyDiscovery] = useState({
    title: "",
    description: ""
  });

  useEffect(() => {
    async function fetchCurator() {
        try {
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
        } catch (e) {
            setDailyDiscovery({
                title: "Indigo Secrets of the Thar",
                description: "Explore the 14th-century dabu printing technique where mud meets moonlight."
            });
        } finally {
            setLoading(false);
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
        
        <div className="absolute bottom-20 left-10 md:left-20 max-w-3xl text-white">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xs tracking-[0.4em] uppercase text-gold font-medium"
          >
            Today's Discovery
          </motion.span>
          
          {loading ? (
             <div className="h-40 flex items-center">
                 <div className="w-10 h-10 border-2 border-white/30 border-t-white rounded-full animate-spin" />
             </div>
          ) : (
             <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
             >
                <h1 className="text-5xl md:text-7xl font-serif mt-6 leading-[1.1] tracking-tight">{dailyDiscovery.title}</h1>
                <p className="mt-8 text-lg md:text-xl opacity-90 max-w-2xl font-light leading-relaxed tracking-wide">{dailyDiscovery.description}</p>
                <button className="mt-10 px-10 py-4 bg-terracotta text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-forest transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95">
                  Enter Living Museum
                </button>
             </motion.div>
          )}
        </div>
      </motion.section>

      <ChooseJourney />
      <HeritageTrail />
      <TodayDiscovery />
      <ContinueJourney />
      <CuratorRecommendations />
      <CommunitySpotlight />
      <TinyDiscovery />
    </div>
  );
}
