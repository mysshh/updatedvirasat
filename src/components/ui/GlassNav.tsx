import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";
import { LucideMenu, LucideX } from "lucide-react";

export const GlassNav = () => {
  const [hidden, setHidden] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) setHidden(true);
    else setHidden(false);
  });

  const links = [
    { name: "Discover", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Preserve", path: "/preserve" },
    { name: "Community", path: "/community" },
    { name: "Your Museum", path: "/your-museum" },
  ];

  return (
    <motion.nav
      className="fixed top-6 left-6 right-6 z-50 flex items-center justify-between px-6 py-3 rounded-full bg-ivory/70 backdrop-blur-xl border border-white/20 shadow-sm"
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="font-display text-xl text-charcoal">VIRASAT</div>
      
      <div className="hidden md:flex gap-8">
        {links.map((link) => (
          <a key={link.name} href={link.path} className="text-charcoal hover:text-bronze transition-colors">
            {link.name}
          </a>
        ))}
      </div>

      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <LucideX /> : <LucideMenu />}
      </button>
    </motion.nav>
  );
};
