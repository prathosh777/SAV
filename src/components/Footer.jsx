import React from "react";
import { motion } from "framer-motion";
import bgImg from "../assets/images/hero-slider-1.jpg";
const Footer = () => {
  return (
    <footer
      className="relative bg-[#0d0d0d] bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImg})`,
        backgroundAttachment: "fixed", // Parallax effect for depth
      }}
    >
      <div className="absolute inset-0  " />

      <div className="relative z-10 py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            
            {/* Left Column */}
            <FooterCol delay={0}>
              <nav className="flex flex-col space-y-5">
                {["HOME", "MENUS", "ABOUT US", "OUR CHEFS", "CONTACT"].map((item) => (
                  <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="nav-link">
                    {item}
                  </a>
                ))}
              </nav>
            </FooterCol>

            {/* Center Column - Redesigned Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative p-1"
            >
              {/* Elegant Border Frame */}
              <div className="absolute inset-0 border border-[#c9ab81]/20 m-2" />
              <div className="absolute inset-0 border-x-2 border-[#c9ab81]/40" />
              
              <div className="relative z-10 bg-black/40 backdrop-blur-sm px-8 py-14 text-center">
                <h3 className="font-['Forum'] text-3xl md:text-4xl text-[#c9ab81] mb-6 tracking-wide">
                  SRI ANNA <br /> VENKATESHWARA
                  <span className="block text-xl text-white/80 mt-2 font-sans tracking-[0.3em]">RESTAURANT</span>
                </h3>

                <div className="space-y-4 text-[#9e9e9e] text-sm mb-10">
                  <address className="not-italic leading-relaxed">
                    Saravanampatti, Coimbatore,<br /> Tamil Nadu, India
                  </address>
                  <a href="mailto:contact@sriannavenkateshwara.com" className="block hover:text-[#c9ab81] transition-colors">
                    contact@sriannavenkateshwara.com
                  </a>
                  <a href="tel:+919876543210" className="block text-white font-medium">
                    Booking Request : <span className="text-[#c9ab81]">+91 98765 43210</span>
                  </a>
                  <p className="pt-2 italic">Open : 09:00 am - 10:00 pm</p>
                </div>

                <div className="flex justify-center gap-3 mb-10">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-2 h-2 border border-[#c9ab81] rotate-45" />
                  ))}
                </div>

                <h4 className="font-['Forum'] text-2xl text-white mb-4">Newsletter</h4>
                <form className="relative max-w-xs mx-auto group">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full bg-transparent border-b border-[#c9ab81]/30 py-3 text-white text-sm focus:outline-none focus:border-[#c9ab81] transition-all text-center"
                  />
                  <button type="submit" className="mt-4 text-[#c9ab81] text-xs font-bold tracking-widest hover:text-white transition-colors">
                    SUBSCRIBE NOW
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Right Column */}
            <FooterCol delay={0.2}>
              <nav className="flex flex-col space-y-5">
                {["FACEBOOK", "INSTAGRAM", "TWITTER", "YOUTUBE", "GOOGLE MAP"].map((item) => (
                  <a key={item} href="#" className="nav-link">
                    {item}
                  </a>
                ))}
              </nav>
            </FooterCol>
          </div>

          <div className="mt-20 pt-8 border-t border-white/5 text-center text-[#9e9e9e] text-xs tracking-widest uppercase">
            © 2026 Sri Anna Venkateshwara Restaurant.
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .nav-link {
          display: block;
          color: #9e9e9e;
          font-size: 0.75rem;
          letter-spacing: 0.25em;
          transition: all 0.3s ease;
        }
        .nav-link:hover {
          color: #c9ab81;
          transform: translateX(5px);
        }
      `}</style>
    </footer>
  );
};

const FooterCol = ({ children, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.8 }}
    className="hidden lg:flex flex-col items-center justify-center h-full pt-12"
  >
    {children}
  </motion.div>
);

export default Footer;