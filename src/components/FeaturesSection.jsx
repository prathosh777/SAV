import React from "react";
import { motion } from "framer-motion";
import chef from "../assets/images/samaykaran.svg";
import party from "../assets/images/party_15878585.svg";
import hygiene from "../assets/images/hygienic_food.svg";
import environment from "../assets/images/fresh-env.svg";

const FeaturesSection = () => {
  const features = [
    {
      icon: hygiene,
      title: "Hygienic Food",
      desc: "Prepared with utmost care and cleanliness in our state-of-the-art kitchen.",
    },
    {
      icon: environment,
      title: "Fresh Environment",
      desc: "A serene and welcoming atmosphere for a memorable dining experience.",
    },
    {
      icon: chef,
      title: "Skilled Chefs",
      desc: "Expert chefs crafting authentic dishes with traditional recipes.",
    },
    {
      icon: party,
      title: "Event & Party",
      desc: "Perfect venue for celebrations, gatherings, and special occasions.",
    },
  ];

  return (
    <section className="relative py-24 bg-[#0a0a0a] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#c9ab81"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#c9ab81] text-xs tracking-[0.3em] uppercase mb-4 font-medium"
          >
            Why Choose Us
          </motion.p>

          {/* Decorative divider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
            <div className="flex gap-2">
              <div className="w-8 h-8 border border-[#c9ab81] rotate-45 flex items-center justify-center">
                <div className="w-3 h-3 bg-[#c9ab81] rotate-45"></div>
              </div>
            </div>
            <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-['Forum'] text-5xl md:text-6xl text-white"
          >
            Our Strength
          </motion.h2>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="relative text-center group"
            >
              {/* Icon Container with Border */}
              <div className="relative inline-flex items-center justify-center w-[90px] h-[90px] mb-8 mx-auto">
                {/* Rotating Border */}
                <motion.div
                  className="absolute inset-0 border-2 border-[#c9ab81] rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Background Circle */}
                <div className="absolute inset-0 bg-[#c9ab81] rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300" />

                {/* Icon - Centered */}
                <div className="relative z-10 w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    className="w-14 h-14 object-contain"
                    style={{
                      filter:
                        "brightness(0) saturate(100%) invert(77%) sepia(23%) saturate(634%) hue-rotate(344deg) brightness(94%) contrast(88%)",
                    }}
                  />
                </div>
              </div>

              {/* Title */}
              <h3 className="font-['Forum'] text-2xl text-white mb-4 group-hover:text-[#c9ab81] transition-colors duration-300">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-[#9e9e9e] leading-relaxed text-sm max-w-xs mx-auto">
                {feature.desc}
              </p>

              {/* Bottom Accent Line */}
              <div className="mt-6 w-12 h-0.5 bg-[#c9ab81] mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute bottom-10 left-10 w-24 h-24 border border-[#c9ab81] rotate-45 opacity-10"
        animate={{ rotate: [45, 405] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-10 right-10 w-16 h-16 border border-[#c9ab81] rounded-full opacity-10"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </section>
  );
};

export default FeaturesSection;
