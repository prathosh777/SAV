import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";

// Back to Top Button
const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          whileHover={{ y: -5 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#c9ab81] text-black rounded-full flex items-center justify-center hover:bg-[#d4bc91] transition-colors shadow-lg"
          aria-label="Back to top"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

// About Us Page Component
export default function AboutUsPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 10 - 5;
      const y = (e.clientY / window.innerHeight) * 10 - 5;
      setMousePosition({ x: -x * 2, y: -y * 2 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1920&q=80)",
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
            scale: "1.1",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0a0a0a]" />

        {/* Floating Background Circles */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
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

        <motion.div
          style={{ opacity }}
          className="relative z-10 text-center px-4 max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <p className="text-[#c9ab81] text-xs tracking-[0.4em] uppercase mb-6 font-medium">
              Since 2020
            </p>

            {/* Decorative divider */}
            <div className="flex items-center justify-center gap-3 mb-10">
              <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
              <div className="flex gap-2">
                <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
                <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
              </div>
              <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-['Forum'] text-7xl md:text-9xl text-white mb-8 leading-none"
          >
            Our Story
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-[#9e9e9e] max-w-2xl mx-auto leading-relaxed"
          >
            A legacy of culinary excellence spanning nearly half a decade, where
            tradition meets innovation
          </motion.p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1,
            duration: 0.8,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-[#c9ab81] text-xs tracking-widest uppercase">
              Scroll
            </span>
            <svg
              className="w-6 h-6 text-[#c9ab81]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </motion.div>
      </section>

      {/* Our Journey Section */}
      <section className="relative py-32 bg-[#0a0a0a] overflow-hidden">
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

        {/* Floating circles */}
        <div className="absolute inset-0 opacity-[0.5] pointer-events-none">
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
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <p className="text-[#c9ab81] text-xs tracking-[0.4em] uppercase mb-6 font-medium">
                The Beginning
              </p>

              {/* Decorative divider */}
              <div className="flex items-center justify-center gap-3 mb-10">
                <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
                  <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
                </div>
                <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
              </div>

              <h2 className="font-['Forum'] text-5xl md:text-7xl text-white mb-8">
                Where It All Began
              </h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=80"
                    alt="Restaurant history"
                    className="w-full h-[500px] object-cover"
                  />
                  {/* Corner decorations */}
                  <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-[#c9ab81]" />
                  <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-[#c9ab81]" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="flex items-start gap-6">
                  <div className="font-['Forum'] text-6xl text-[#c9ab81] leading-none flex-shrink-0">
                    2020
                  </div>
                  <div>
                    <h3 className="font-['Forum'] text-2xl text-white mb-3">
                      A Humble Beginning, A Big Dream
                    </h3>
                    <p className="text-[#9e9e9e] leading-relaxed text-sm">
                      In 2020, our journey began with a simple vision — to
                      deliver fresh, hygienic, and flavorful food from our cloud
                      kitchen to every home. What started as a small setup with
                      limited resources was powered by passion, dedication, and
                      a commitment to quality.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 h-px bg-[#c9ab81]/20"></div>
                  <div className="w-2 h-2 border border-[#c9ab81] rotate-45"></div>
                  <div className="flex-1 h-px bg-[#c9ab81]/20"></div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="font-['Forum'] text-6xl text-[#c9ab81] leading-none flex-shrink-0">
                    2023
                  </div>
                  <div>
                    <h3 className="font-['Forum'] text-2xl text-white mb-3">
                      Growing with Trust and Taste
                    </h3>
                    <p className="text-[#9e9e9e] leading-relaxed text-sm">
                      By 2023, our dedication began to turn into recognition.
                      With growing customer support, we expanded our menu,
                      refined our cooking processes, and strengthened our
                      packaging and delivery systems.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 h-px bg-[#c9ab81]/20"></div>
                  <div className="w-2 h-2 border border-[#c9ab81] rotate-45"></div>
                  <div className="flex-1 h-px bg-[#c9ab81]/20"></div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="font-['Forum'] text-6xl text-[#c9ab81] leading-none flex-shrink-0">
                    2025
                  </div>
                  <div>
                    <h3 className="font-['Forum'] text-2xl text-white mb-3">
                      From Passion to Perfection
                    </h3>
                    <p className="text-[#9e9e9e] leading-relaxed text-sm">
                      In 2025, we proudly stand as a trusted name known for
                      hygienic preparation, authentic flavors, and reliable
                      service. What began as a small dream has transformed into
                      a well-recognized cloud kitchen brand committed to
                      excellence.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="relative py-32 bg-[#0a0a0a]">
        {/* Floating circles */}
        <div className="absolute inset-0 opacity-[0.5] pointer-events-none">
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
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-[#c9ab81] text-xs tracking-[0.4em] uppercase mb-6 font-medium">
              Our Philosophy
            </p>

            {/* Decorative divider */}
            <div className="flex items-center justify-center gap-3 mb-10">
              <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
              <div className="flex gap-2">
                <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
                <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
              </div>
              <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
            </div>

            <h2 className="font-['Forum'] text-5xl md:text-7xl text-white mb-8 max-w-4xl mx-auto">
              Crafted with Passion, Served with Heart
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
            {[
              {
                number: "01",
                title: "Quality Ingredients",
                description:
                  "We source only the finest seasonal ingredients from local farmers and trusted suppliers, ensuring every dish is a celebration of flavor and freshness.",
              },
              {
                number: "02",
                title: "Artisan Technique",
                description:
                  "Our chefs blend time-honored culinary traditions with modern innovation, creating dishes that honor the past while embracing the future.",
              },
              {
                number: "03",
                title: "Memorable Experiences",
                description:
                  "Beyond food, we craft moments. Every detail, from ambiance to service, is designed to create memories that last a lifetime.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative text-center group border-2 border-[#c9ab81]/20 p-8 hover:border-[#c9ab81] transition-all duration-300"
              >
                {/* Corner decorations */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#c9ab81]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#c9ab81]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="font-['Forum'] text-7xl text-[#c9ab81]/20 group-hover:text-[#c9ab81] transition-colors mb-6">
                  {item.number}
                </div>
                <h3 className="font-['Forum'] text-2xl text-white mb-4">{item.title}</h3>
                <p className="text-[#9e9e9e] leading-relaxed text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto border-2 border-[#c9ab81]/20 p-12 relative group hover:border-[#c9ab81]/40 transition-all duration-300"
          >
            {/* Corner decorations */}
            {/* <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-[#c9ab81]" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-[#c9ab81]" /> */}

            <blockquote className="text-center">
              <p className="font-['Forum'] text-2xl md:text-3xl text-white mb-6 italic leading-relaxed">
                "Food is not just sustenance. It's an expression of culture, a
                bridge between people, and a canvas for creativity. At Sri Anna
                Venkateshwara, we pour our hearts into every dish."
              </p>
              <footer className="flex items-center justify-center gap-4">
                <div className="w-12 h-px bg-[#c9ab81]" />
                {/* <cite className="text-[#c9ab81] not-italic tracking-wider text-sm">
                  Alessandro Rossi, Founder & Head Chef
                </cite> */}
                <div className="w-12 h-px bg-[#c9ab81]" />
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
        {/* Floating circles */}
        <div className="absolute inset-0 opacity-[0.5] pointer-events-none">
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
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-[#c9ab81] text-xs tracking-[0.4em] uppercase mb-6 font-medium">
              Visual Journey
            </p>

            {/* Decorative divider */}
            <div className="flex items-center justify-center gap-3 mb-10">
              <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
              <div className="flex gap-2">
                <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
                <div className="w-3 h-3 border border-[#c9ab81] rotate-45"></div>
              </div>
              <div className="w-12 h-[1px] bg-[#c9ab81]"></div>
            </div>

            <h2 className="font-['Forum'] text-5xl md:text-7xl text-white">
              Moments at Sri Anna Venkateshwara
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto">
            {[
              "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80",
              "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
              "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80",
              "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600&q=80",
              "https://images.unsplash.com/photo-1515669097368-22e68427d265?w=600&q=80",
              "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80",
              "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=600&q=80",
              "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80",
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="relative overflow-hidden group cursor-pointer aspect-square border-2 border-transparent hover:border-[#c9ab81] transition-all duration-300"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Corner decorations on hover */}
                <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-[#c9ab81] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-[#c9ab81] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BackToTop />
    </div>
  );
}