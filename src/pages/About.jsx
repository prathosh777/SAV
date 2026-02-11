import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";

// Header Component (Same as main site)
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 50) {
        setIsScrolled(true);
        setIsVisible(currentScrollY < lastScrollY || currentScrollY < 100);
      } else {
        setIsScrolled(false);
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return <div id="About-Us"></div>;
};

const Footer = () => {
  return (
    <footer
      className="relative bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80)",
      }}
    >
      <div className="absolute inset-0 bg-black/90" />
      <div className="relative z-10 py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 mb-12">
            <div className="text-center lg:text-left">
              <h3 className="text-3xl    text-[#c9ab81] mb-6">
                Sri Anna Venkateshwara
              </h3>
              <address className="text-[#a5a5a5]   not-italic mb-4">
                Restaurant St, Delicious City, London 9578, UK
              </address>
              <a
                href="mailto:booking@Sri Anna Venkateshwara.com"
                className="text-[#a5a5a5]   block mb-4 hover:text-[#c9ab81] transition-colors"
              >
                booking@Sri Anna Venkateshwara.com
              </a>
              <a
                href="tel:+88123123456"
                className="text-[#a5a5a5]   block mb-4 hover:text-[#c9ab81] transition-colors"
              >
                Booking Request : +88-123-123456
              </a>
              <p className="text-[#a5a5a5]   mb-8">
                Open : 09:00 am - 01:00 pm
              </p>

              <div className="flex justify-center lg:justify-start gap-4 mb-8">
                <div className="w-12 h-px bg-[#c9ab81]" />
                <div className="w-12 h-px bg-[#c9ab81]" />
                <div className="w-12 h-px bg-[#c9ab81]" />
              </div>

              <p className="text-xl    text-white mb-3">Get News & Offers</p>
              <p className="text-[#a5a5a5]   text-sm mb-6">
                Subscribe us & Get{" "}
                <span className="text-[#c9ab81]">25% Off.</span>
              </p>

              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-[#1a1a1a] border border-[#c9ab81]/20 px-4 py-3 text-white   text-sm focus:outline-none focus:border-[#c9ab81]"
                />
                <button className="px-6 py-3 bg-[#c9ab81] text-[#0c0c0c]   text-sm font-bold hover:bg-[#b89968] transition-colors">
                  Subscribe
                </button>
              </form>
            </div>

            <div className="text-center">
              <ul className="space-y-4">
                {["Home", "Menus", "About Us", "Our Chefs", "Contact"].map(
                  (item, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-[#a5a5a5]   hover:text-[#c9ab81] transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div className="text-center">
              <ul className="space-y-4">
                {[
                  "Facebook",
                  "Instagram",
                  "Twitter",
                  "Youtube",
                  "Google Map",
                ].map((item, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-[#a5a5a5]   hover:text-[#c9ab81] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-[#c9ab81]/20 pt-8 text-center">
            <p className="text-[#a5a5a5]   text-sm">
              &copy; 2022 Sri Anna Venkateshwara. All Rights Reserved | Crafted
              by{" "}
              <a
                href="https://github.com/codewithsadee"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c9ab81] hover:underline"
              >
                codewithsadee
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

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
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#c9ab81] text-[#0c0c0c] rounded-full flex items-center justify-center hover:bg-[#b89968] transition-colors shadow-lg"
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
    <div className="bg-[#0c0c0c] min-h-screen">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Forum&display=swap");

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: "DM Sans", sans-serif;
          overflow-x: hidden;
        }

        . {
          font-family: "Forum", cursive;
        }

        . {
          font-family: "DM Sans", sans-serif;
        }
      `}</style>

      <Header />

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
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0c0c0c]" />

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
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-16 h-px bg-[#c9ab81]" />
              <span className="text-[#c9ab81]   text-sm tracking-[0.3em] uppercase">
                Since 2020
              </span>
              <div className="w-16 h-px bg-[#c9ab81]" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-7xl md:text-9xl    text-white mb-8 leading-none"
          >
            Our Story
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-[#a5a5a5]   max-w-2xl mx-auto leading-relaxed"
          >
            A legacy of culinary excellence spanning nearly three decades, where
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
            <span className="text-[#c9ab81]   text-xs tracking-widest uppercase">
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
      <section className="py-32 bg-[#0c0c0c] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <p className="text-[#c9ab81]   text-sm tracking-[0.3em] uppercase mb-4">
                The Beginning
              </p>
              <h2 className="text-5xl md:text-7xl    text-white mb-8">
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
                    className="w-full h-[500px] object-cover shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[#c9ab81] -z-10" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="flex items-start gap-4">
                  <div className="text-6xl    text-[#c9ab81] leading-none">
                    2020
                  </div>
                  <div>
                    <h3 className="text-2xl    text-white mb-3">
                      A Humble Beginning, A Big Dream
                    </h3>
                    <p className="text-[#a5a5a5]   leading-relaxed">
                      In 2020, our journey began with a simple vision — to
                      deliver fresh, hygienic, and flavorful food from our cloud
                      kitchen to every home. What started as a small setup with
                      limited resources was powered by passion, dedication, and
                      a commitment to quality.
                    </p>
                  </div>
                </div>

                <div className="w-full h-px bg-[#c9ab81]/20" />

                <div className="flex items-start gap-4">
                  <div className="text-6xl    text-[#c9ab81] leading-none">
                    2023
                  </div>
                  <div>
                    <h3 className="text-2xl    text-white mb-3">
                      Growing with Trust and Taste
                    </h3>
                    <p className="text-[#a5a5a5]   leading-relaxed">
                      By 2023, our dedication began to turn into recognition.
                      With growing customer support, we expanded our menu,
                      refined our cooking processes, and strengthened our
                      packaging and delivery systems.
                    </p>
                  </div>
                </div>

                <div className="w-full h-px bg-[#c9ab81]/20" />

                <div className="flex items-start gap-4">
                  <div className="text-6xl    text-[#c9ab81] leading-none">
                    2025
                  </div>
                  <div>
                    <h3 className="text-2xl    text-white mb-3">
                      From Passion to Perfection
                    </h3>
                    <p className="text-[#a5a5a5]   leading-relaxed">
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
      <section className="py-32 bg-[#161616] relative">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80)",
              backgroundSize: "cover",
              backgroundPosition: "center",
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
            <p className="text-[#c9ab81]   text-sm tracking-[0.3em] uppercase mb-4">
              Our Philosophy
            </p>
            <h2 className="text-5xl md:text-7xl    text-white mb-8 max-w-4xl mx-auto">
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
                className="text-center group"
              >
                <div className="text-7xl    text-[#c9ab81]/20 group-hover:text-[#c9ab81] transition-colors mb-6">
                  {item.number}
                </div>
                <h3 className="text-2xl    text-white mb-4">{item.title}</h3>
                <p className="text-[#a5a5a5]   leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-[#0c0c0c]/50 border border-[#c9ab81]/20 p-12"
          >
            <blockquote className="text-center">
              <p className="text-2xl md:text-3xl    text-white mb-6 italic leading-relaxed">
                "Food is not just sustenance. It's an expression of culture, a
                bridge between people, and a canvas for creativity. At Sri Anna
                Venkateshwara, we pour our hearts into every dish."
              </p>
              <footer className="flex items-center justify-center gap-4">
                <div className="w-12 h-px bg-[#c9ab81]" />
                <cite className="text-[#c9ab81]   not-italic tracking-wider">
                  Alessandro Rossi, Founder & Head Chef
                </cite>
                <div className="w-12 h-px bg-[#c9ab81]" />
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}

      {/* Gallery Section */}
      <section className="py-32 bg-[#161616]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-[#c9ab81]   text-sm tracking-[0.3em] uppercase mb-4">
              Visual Journey
            </p>
            <h2 className="text-5xl md:text-7xl    text-white">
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
                className="relative overflow-hidden group cursor-pointer aspect-square"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* <Footer /> */}
      <BackToTop />
    </div>
  );
}
