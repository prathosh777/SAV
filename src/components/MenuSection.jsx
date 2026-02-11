import React from "react";
import { motion } from "framer-motion";
import vada from "../assets/images/Vada.jpg.jpeg"
import dosa from "../assets/images/Dosa.jpg.jpeg"
import choleBhature from "../assets/images/chole-Bhatura.jpg.jpeg"
import dalTadka from "../assets/images/Dal Tadka.jpg.jpeg"
import gulab from "../assets/images/gulab.jpeg"


const MenuSection = () => {
  const menuItems = [
    {
      name: "Idli Sambar",
      desc: "Soft steamed idlis served with hot sambar and coconut chutney.",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80",
      tag: "BREAKFAST",
      column: "left",
    },
    {
      name: "Medu Vada",
      desc: "Crispy lentil vadas served with sambar and coconut chutney.",
      image:vada,
      tag: null,
      column: "left",
    },
    {
      name: "Vegetable Biryani",
      desc: "Fragrant basmati rice cooked with mixed vegetables and house spices.",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
      tag: null,
      column: "left",
    },
    {
      name: "Chole Bhature",
      desc: "Fluffy deep-fried bread paired with spicy chickpea curry and pickled onions.",
      image: choleBhature,
      tag: "POPULAR",
      column: "left",
    },
    {
      name: "Masala Dosa",
      desc: "Crisp dosa filled with spiced potato masala, served with sambar and chutneys.",
      image: dosa,
      tag: null,
      column: "right",
    },
    {
      name: "Paneer Butter Masala",
      desc: "Rich tomato and butter gravy with soft paneer cubes — best with naan or rice.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80",
      tag: "CHEF'S SPECIAL",
      column: "right",
    },
    {
      name: "Dal Tadka with Jeera Rice",
      desc: "Yellow lentils tempered with aromatic spices, served with fragrant cumin rice.",
      image: dalTadka,
      tag: null,
      column: "right",
    },
    {
      name: "Gulab Jamun (Dessert)",
      desc: "Soft syrup-soaked milk dumplings — a sweet finish to your meal.",
      image: gulab,
      tag: null,
      column: "right",
    },
  ];

  const leftColumn = menuItems.filter(item => item.column === "left");
  const rightColumn = menuItems.filter(item => item.column === "right");

  return (
    <section className="relative py-24 bg-[#0a0a0a] overflow-hidden" id="menu">
      {/* Background Pattern - Large decorative circles */}
      <div className="absolute inset-0 opacity-[.25] pointer-events-none">
  <motion.div 
    className="absolute top-20 left-10 w-96 h-96 border-[40px] border-[#c9ab81] rounded-full"
    animate={{
      y: [0, -30, 0],
      x: [0, 20, 0],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
  
  <motion.div 
    className="absolute top-40 left-32 w-64 h-64 border-[30px] border-[#c9ab81] rounded-full"
    animate={{
      y: [0, 25, 0],
      x: [0, -15, 0],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 0.5,
    }}
  />
  
  <motion.div 
    className="absolute bottom-20 left-20 w-80 h-80 border-[35px] border-[#c9ab81] rounded-full"
    animate={{
      y: [0, -20, 0],
      x: [0, 15, 0],
    }}
    transition={{
      duration: 7,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1,
    }}
  />
  
  <motion.div 
    className="absolute top-10 right-10 w-72 h-72 border-[32px] border-[#c9ab81] rounded-full"
    animate={{
      y: [0, 30, 0],
      x: [0, -20, 0],
    }}
    transition={{
      duration: 9,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 0.3,
    }}
  />
  
  <motion.div 
    className="absolute bottom-32 right-32 w-96 h-96 border-[40px] border-[#c9ab81] rounded-full"
    animate={{
      y: [0, -25, 0],
      x: [0, 20, 0],
    }}
    transition={{
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1.5,
    }}
  />
</div>

      {/* Decorative Image - Top Right */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="absolute top-32 right-20 w-64 h-64 z-10 hidden lg:block"
      >
        <img
          src="https://images.unsplash.com/photo-1596040033229-a0b55ee2c2c4?w=400&q=80"
          alt="Indian spices"
          className="w-full h-full object-cover rounded-full"
        />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#c9ab81] text-xs tracking-[0.4em] uppercase mb-6 font-medium"
          >
            Special Selection
          </motion.p>

          {/* Decorative divider */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-10"
          >
            <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
            <div className="flex gap-2">
              <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
              <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
            </div>
            <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-['Forum'] text-6xl md:text-7xl text-white"
          >
            Delicious Menu
          </motion.h2>
        </div>

        {/* Menu Grid - Two Columns */}
        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-8 max-w-7xl mx-auto">
          {/* Left Column */}
          <div className="space-y-8">
            {leftColumn.map((item, index) => (
              <MenuItem key={index} item={item} index={index} />
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {rightColumn.map((item, index) => (
              <MenuItem key={index} item={item} index={index + 4} />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <motion.button
        className="fixed bottom-8 right-8 w-14 h-14 bg-[#c9ab81] rounded-full flex items-center justify-center text-black hover:bg-[#d4bc91] transition-colors shadow-lg z-50"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -5 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 5 L5 10 L6.5 11.5 L10 8 L13.5 11.5 L15 10 Z" />
        </svg>
      </motion.button>
    </section>
  );
};

// Menu Item Component
const MenuItem = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="flex gap-6 group"
    >
      {/* Image with rounded container */}
      <div className="relative flex-shrink-0">
        <div className="w-24 h-24 rounded-2xl overflow-hidden bg-black">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        
        {/* Shadow effect */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-black/40 blur-md rounded-full"></div>
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-start gap-3 mb-2">
          <h3 className="font-['Forum'] text-2xl text-white group-hover:text-[#c9ab81] transition-colors duration-300 flex-1">
            {item.name}
          </h3>
          {item.tag && (
            <span className="px-3 py-1 bg-[#c9ab81] text-black text-[10px] font-bold tracking-wider flex-shrink-0">
              {item.tag}
            </span>
          )}
        </div>
        
        {/* Dotted line */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 h-[1px] border-b border-dashed border-[#c9ab81]/30"></div>
        </div>
        
        <p className="text-[#9e9e9e] text-sm leading-relaxed">
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
};

export default MenuSection;