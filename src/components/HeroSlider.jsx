// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const HeroSlider = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

//   const slides = [
//     {
//       image:
//         "../assets/images/bg-img-3.jpg",
//       subtitle: "Traditional & Hygiene",
//       title: "For the love of delicious food",
//       description: "Come with family & feel the joy of mouthwatering food",
//     },
//     {
//       image:
//         "../assets/images/bg-img-1.jpg",
//       subtitle: "Delightful Experience",
//       title: "Flavors Inspired by the Seasons",
//       description: "Come with family & feel the joy of mouthwatering food",
//     },
//     {
//       image:
//         "../assets/images/delicious-food-table.jpg",
//       subtitle: "Amazing & Delicious",
//       title: "Where every flavor tells a story",
//       description: "Come with family & feel the joy of mouthwatering food",
//     },
//   ];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 7000);

//     return () => clearInterval(interval);
//   }, [slides.length]);

//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       const x = (e.clientX / window.innerWidth) * 10 - 5;
//       const y = (e.clientY / window.innerHeight) * 10 - 5;
//       setMousePosition({ x: -x * 2, y: -y * 2 });
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, []);

//   const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
//   const prevSlide = () =>
//     setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

//   return (
//     <section className="relative h-screen overflow-hidden" id="home">
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={currentSlide}
//           initial={{ opacity: 0, scale: 1.1 }}
//           animate={{ opacity: 1, scale: 1 }}
//           exit={{ opacity: 0, scale: 0.95 }}
//           transition={{ duration: 0.7 }}
//           className="absolute inset-0"
//         >
//           <div
//             className="absolute inset-0 bg-cover bg-center"
//             style={{
//               backgroundImage: `url(${slides[currentSlide].image})`,
//               transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
//               transition: "transform 0.3s ease-out",
//               scale: "1.1",
//             }}
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
//         </motion.div>
//       </AnimatePresence>

//       <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
//         <div className="max-w-4xl">
//           <motion.p
//             key={`subtitle-${currentSlide}`}
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2 }}
//             className="text-[#c9ab81]   text-sm tracking-[0.3em] uppercase mb-6"
//           >
//             {slides[currentSlide].subtitle}
//           </motion.p>

//           <motion.h1
//             key={`title-${currentSlide}`}
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4 }}
//             className="text-6xl md:text-8xl    text-white mb-8 leading-tight"
//           >
//             {slides[currentSlide].title}
//           </motion.h1>

//           <motion.p
//             key={`desc-${currentSlide}`}
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.6 }}
//             className="text-[#a5a5a5]   text-lg mb-12 max-w-2xl mx-auto"
//           >
//             {slides[currentSlide].description}
//           </motion.p>

//           <motion.a
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.8 }}
//             href="#menu"
//             className="inline-block relative px-12 py-5 bg-[#c9ab81] text-[#0c0c0c]   text-sm font-bold tracking-wider overflow-hidden group"
//           >
//             <span className="relative z-10 group-hover:text-white transition-colors">
//               View Our Menu
//             </span>
//             <span className="absolute inset-0 bg-[#0c0c0c] transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
//           </motion.a>
//         </div>
//       </div>

//       {/* Navigation Buttons */}
//       <button
//         onClick={prevSlide}
//         className="absolute left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border-2 border-[#c9ab81] flex items-center justify-center text-[#c9ab81] hover:bg-[#c9ab81] hover:text-[#0c0c0c] transition-all"
//         aria-label="Previous slide"
//       >
//         <svg
//           className="w-6 h-6"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M15 19l-7-7 7-7"
//           />
//         </svg>
//       </button>

//       <button
//         onClick={nextSlide}
//         className="absolute right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border-2 border-[#c9ab81] flex items-center justify-center text-[#c9ab81] hover:bg-[#c9ab81] hover:text-[#0c0c0c] transition-all"
//         aria-label="Next slide"
//       >
//         <svg
//           className="w-6 h-6"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M9 5l7 7-7 7"
//           />
//         </svg>
//       </button>

//       {/* Slide Indicators */}
//       <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-3">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentSlide(index)}
//             className={`w-12 h-1 transition-all ${
//               index === currentSlide ? "bg-[#c9ab81]" : "bg-white/30"
//             }`}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default HeroSlider;
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

import bgImg2 from "../assets/images/bg-img-6.jpg";
import bgImg1 from "../assets/images/hero-slider-2.jpg";
import bgImg3 from "../assets/images/bg-img-2.jpg";
import bgImg4 from "../assets/images/bg-img-4.jpg";
import bgImg5 from "../assets/images/food-table.jpg";

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const slides = [
    {
      image: bgImg2,
      subtitle: "Delightful Experience",
      title: "Flavors Inspired by the Seasons",
      description: "Order online & enjoy fresh meals delivered to your doorstep",
    },
    {
      image: bgImg3,
      subtitle: "Amazing & Delicious",
      title: "Where every flavor tells a story",
      description: "Crafted with love in our kitchen, delivered with care",
    },
    {
      image: bgImg4,
      subtitle: "Cloud Kitchen with a heart",
      title: "For the love of delicious food",
      description: "Experience restaurant-quality meals from our cloud kitchen",
    },
    {
      image: bgImg5,
      subtitle: "Fresh & Hygienic",
      title: "Made fresh, delivered fast",
      description: "Your favorite meals prepared in our modern cloud kitchen",
    },
  ];

  // Preload images to prevent flicker during transitions
  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Using requestAnimationFrame for smoother parallax performance
      window.requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 10 - 5;
        const y = (e.clientY / window.innerHeight) * 10 - 5;
        setMousePosition({ x: -x * 2, y: -y * 2 });
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative h-[110vh] overflow-hidden" id="home">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 5, ease: "linear" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slides[currentSlide].image})`,
              transform: `translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0)`, // translate3d triggers GPU acceleration
              filter: "brightness(1.2)",
              willChange: "transform",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
        <div className="max-w-4xl">
          <motion.p
            key={`subtitle-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#c9ab81] text-sm tracking-[0.3em] uppercase mb-6"
          >
            {slides[currentSlide].subtitle}
          </motion.p>

          <motion.h1
            key={`title-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-8xl text-white mb-8 leading-tight font-serif"
          >
            {slides[currentSlide].title}
          </motion.h1>

          <motion.p
            key={`desc-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-[#a5a5a5] text-lg mb-12 max-w-2xl mx-auto"
          >
            {slides[currentSlide].description}
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            href="#menu"
            className="inline-block relative px-12 py-5 bg-[#c9ab81] text-[#0c0c0c] text-sm font-bold tracking-wider overflow-hidden group"
          >
            <span className="relative z-10 group-hover:text-white transition-colors">
              View Our Menu
            </span>
            <span className="absolute inset-0 bg-[#0c0c0c] transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </motion.a>
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border-2 border-[#c9ab81] flex items-center justify-center text-[#c9ab81] hover:bg-[#c9ab81] hover:text-[#0c0c0c] transition-all"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border-2 border-[#c9ab81] flex items-center justify-center text-[#c9ab81] hover:bg-[#c9ab81] hover:text-[#0c0c0c] transition-all"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-12 h-1 transition-all ${
              index === currentSlide ? "bg-[#c9ab81]" : "bg-white/30"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;