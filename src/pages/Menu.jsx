import React from "react";
import { motion } from "framer-motion";

const Menu = () => {
  const plans = [
    {
      name: "Daily Plan",
      price: "₹150",
      period: "per day",
      description: "Perfect for trying out our authentic cuisine",
      features: [
        "1 Meal per day",
        "Choice of Breakfast/Lunch/Dinner",
        "2 Main Dishes",
        "Rice & Bread",
        "Free Delivery",
      ],
      popular: false,
      gradient: "from-[#c9ab81]/10 to-transparent",
    },
    {
      name: "15 Days Plan",
      price: "₹1,999",
      period: "for 15 days",
      description: "Great value for a fortnight of delicious meals",
      features: [
        "2 Meals per day",
        "Breakfast + Lunch/Dinner",
        "3 Main Dishes",
        "Rice, Bread & Dessert",
        "Free Delivery",
        "Weekend Special Menu",
      ],
      popular: true,
      gradient: "from-[#c9ab81]/20 to-transparent",
      savings: "Save ₹251",
    },
    {
      name: "Monthly Plan",
      price: "₹3,499",
      period: "for 30 days",
      description: "Best value for regular home-cooked meals",
      features: [
        "2 Meals per day",
        "Customizable Menu",
        "4 Main Dishes",
        "Rice, Bread, Dessert & Salad",
        "Priority Delivery",
        "Weekend Special Menu",
        "Flexible Meal Scheduling",
      ],
      popular: false,
      gradient: "from-[#c9ab81]/15 to-transparent",
      savings: "Save ₹1,001",
    },
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-32 relative overflow-hidden">
      {/* Floating Background Circles - Covering entire page */}
      <div className="absolute inset-0 opacity-[0.5] pointer-events-none">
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
          className="absolute top-[60%] left-20 w-80 h-80 border-[35px] border-[#c9ab81] rounded-full"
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

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center pb-16">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#c9ab81" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#c9ab81] text-xs tracking-[0.4em] uppercase mb-6 font-medium"
          >
            Cloud Kitchen Plans
          </motion.p>

          {/* Decorative divider */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-10"
          >
            <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
            <div className="flex gap-2">
              <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
              <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
            </div>
            <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-['Forum'] text-6xl md:text-8xl text-white mb-6"
          >
            Subscription Plans
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-[#9e9e9e] max-w-2xl mx-auto text-lg"
          >
            Choose a plan that fits your lifestyle and enjoy authentic South Indian cuisine delivered fresh to your doorstep
          </motion.p>
        </div>
      </section>

      {/* Pricing Cards Section */}
      <section className="relative py-12">
        <div className="container mx-auto px-4 relative z-10">
          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <PricingCard key={index} plan={plan} index={index} />
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-16"
          >
            <p className="text-[#9e9e9e] text-sm mb-4">
              All plans include fresh ingredients, traditional recipes, and hygienic preparation
            </p>
            <p className="text-[#c9ab81] text-sm">
              Need a custom plan? <a href="tel:+919876543210" className="underline hover:text-[#d4bc91] transition-colors">Contact us</a>
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// Pricing Card Component
const PricingCard = ({ plan, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      whileHover={{ y: -10 }}
      className={`relative group ${plan.popular ? 'md:scale-105' : ''}`}
    >
      {/* Popular Badge */}
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
          <div className="px-6 py-2 bg-[#c9ab81] text-black text-xs font-bold tracking-[0.2em] uppercase">
            MOST POPULAR
          </div>
        </div>
      )}

      {/* Card Container */}
      <div className={`relative h-full border-2 ${plan.popular ? 'border-[#c9ab81]' : 'border-[#c9ab81]/30'} bg-gradient-to-b ${plan.gradient} backdrop-blur-sm p-8 transition-all duration-300 group-hover:border-[#c9ab81]`}>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id={`dots-${index}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#c9ab81"/>
            </pattern>
            <rect width="100%" height="100%" fill={`url(#dots-${index})`} />
          </svg>
        </div>

        <div className="relative z-10">
          {/* Plan Name */}
          <h3 className="font-['Forum'] text-3xl text-white mb-2 text-center">
            {plan.name}
          </h3>

          {/* Description */}
          <p className="text-[#9e9e9e] text-sm text-center mb-8">
            {plan.description}
          </p>

          {/* Price */}
          <div className="text-center mb-8">
            <div className="flex items-baseline justify-center gap-2 mb-2">
              <span className="font-['Forum'] text-5xl text-[#c9ab81]">
                {plan.price}
              </span>
              <span className="text-[#9e9e9e] text-sm">
                {plan.period}
              </span>
            </div>
            {plan.savings && (
              <span className="inline-block px-4 py-1 bg-[#c9ab81]/10 text-[#c9ab81] text-xs font-bold tracking-wider">
                {plan.savings}
              </span>
            )}
          </div>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-8 h-[1px] bg-[#c9ab81]/30"></div>
            <div className="w-2 h-2 border border-[#c9ab81] rotate-45"></div>
            <div className="w-8 h-[1px] bg-[#c9ab81]/30"></div>
          </div>

          {/* Features List */}
          <ul className="space-y-4 mb-10">
            {plan.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[#9e9e9e] text-sm">
                <svg className="w-5 h-5 text-[#c9ab81] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <button className={`w-full py-4 border-2 ${plan.popular ? 'border-[#c9ab81] bg-[#c9ab81] text-black hover:bg-transparent hover:text-[#c9ab81]' : 'border-[#c9ab81] bg-transparent text-[#c9ab81] hover:bg-[#c9ab81] hover:text-black'} text-sm font-bold tracking-[0.2em] uppercase transition-all duration-300`}>
            ORDER NOW
          </button>
        </div>

        {/* Corner Decorations */}
        <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#c9ab81]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#c9ab81]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </motion.div>
  );
};

export default Menu;