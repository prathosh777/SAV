import restaurantExterior from "../assets/images/about.jpeg";
import leafShape from "../assets/images/about-animation.svg";

import React from "react";
import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section className="relative py-24 bg-[#191919]" id="about">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Since 1950 Badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:block">
            <div className="relative w-32 h-32">
              {/* Circular text */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full animate-[spin_20s_linear_infinite]"
              >
                <path
                  id="curve"
                  d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  fill="transparent"
                />
                <text className="text-[6px] fill-[#c9ab81] tracking-[0.3em] uppercase font-bold">
                  <textPath href="#curve" startOffset="0%">
                    • Quality Food • Fresh • Quality Food • Fresh
                  </textPath>
                </text>
              </svg>

              {/* Center text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#c9ab81] rounded-full border-4 border-[#0a0a0a]">
                <span className="text-[10px] text-black font-bold tracking-wider">
                  SINCE
                </span>
                <span className="text-2xl text-black font-['Forum']">2020</span>
              </div>
            </div>
          </div>

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10 mx-auto"
          >
            {/* Decorative leaves on left */}
            <motion.img
              src={leafShape}
              width="200"
              height="200"
              loading="lazy"
              alt="shape"
              className="absolute -top-36 -left-16 w-96 h-96 pointer-events-none opacity-40"
              style={{
                filter:
                  "brightness(0) saturate(100%) invert(77%) sepia(23%) saturate(634%) hue-rotate(344deg) brightness(94%) contrast(88%)",
              }}
              animate={{
                y: [0, -15, 0],
                x: [0, -10, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Section Label */}
            <p className="text-[#c9ab81]  text-xs tracking-[0.3em] uppercase font-medium mb-6 text-center ">
              Our Story
            </p>

            {/* Decorative divider - CENTERED */}

            <div className="flex items-center text-center justify-center  gap-3 mb-8">
              <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
              <div className="flex gap-2">
                <div className="w-8 h-8 border border-[#c9ab81] rotate-45 flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#c9ab81] rotate-45"></div>
                </div>
              </div>
              <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
            </div>

            {/* Main Heading */}
            <h2 className=" text-5xl lg:text-6xl text-white mb-8 leading-tight text-center">
              Where Freshness
              <br />
              Meets Flavor
            </h2>

            {/* Description */}
            <p className="text-[#9e9e9e] leading-relaxed mb-8 text-center px-10 lg:text-left">
              Born from a passion for authentic taste and modern convenience,
              our cloud kitchen was created to bring restaurant-quality food
              straight to your doorstep. We prepare both vegetarian and
              non-vegetarian dishes with the finest ingredients, blending
              traditional recipes with strict hygiene standards.
            </p>

            {/* Phone Section */}
            <div className="mb-8 text-center ">
              <p className="text-white text-sm font-medium mb-2 tracking-wide">
                Book Through Call
              </p>
              <a
                href="tel:+919876543210"
                className="text-[#c9ab81] text-3xl font-['Forum'] hover:text-[#d4bc91] transition-colors"
              >
                +91 98765 43210
              </a>
            </div>

            {/* Read More Button */}
            <div className="text-center ">
              <button className="px-12 py-4 border-2 border-[#c9ab81] text-[#c9ab81] text-sm font-bold tracking-[0.2em] uppercase hover:bg-[#c9ab81] hover:text-black transition-all duration-300">
                READ MORE
              </button>
            </div>
          </motion.div>

          {/* Right Single Large Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] lg:h-[700px]"
          >
            <div className="relative overflow-hidden h-full rounded-lg">
              <img
                src={restaurantExterior}
                alt="Sri Anna Venkateshwara Restaurant"
                className="w-full h-full object-cover"
              />

              {/* Decorative pattern overlay top */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-12">
                <svg viewBox="0 0 100 30" className="w-full h-full">
                  <pattern
                    id="diamond"
                    x="0"
                    y="0"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M10 0 L20 10 L10 20 L0 10 Z"
                      stroke="#c9ab81"
                      fill="none"
                      strokeWidth="1"
                    />
                  </pattern>
                  <rect width="100" height="30" fill="url(#diamond)" />
                </svg>
              </div>

              {/* Decorative pattern overlay bottom */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-12">
                <svg viewBox="0 0 100 30" className="w-full h-full">
                  <pattern
                    id="diamond2"
                    x="0"
                    y="0"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M10 0 L20 10 L10 20 L0 10 Z"
                      stroke="#c9ab81"
                      fill="none"
                      strokeWidth="1"
                    />
                  </pattern>
                  <rect width="100" height="30" fill="url(#diamond2)" />
                </svg>
              </div>

              {/* Elegant border frame effect */}
              <div className="absolute inset-4 border border-[#c9ab81]/30 pointer-events-none"></div>
            </div>
          </motion.div>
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

export default AboutSection;
