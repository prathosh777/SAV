import { motion } from "framer-motion";
// import { useState } from "react";
import img1 from "../assets/images/bg-animation.svg";
import img2 from "../assets/images/service-1.jpg";
import img3 from "../assets/images/service-2.jpg";
import img4 from "../assets/images/service-3.jpg";
import img5 from "../assets/images/bg-img-6.jpg";
// import { motion } from "framer-motion";
import { useState, memo } from "react";
// ... imports remain the same

const ServiceSection = () => {
  const services = [
    { id: 1, title: "Breakfast", image: img2, alt: "Breakfast" },
    { id: 2, title: "South Indian Tiffins", image: img3, alt: "Tiffins" },
    { id: 3, title: "Fresh Juices & Beverages", image: img4, alt: "Drinks" },
  ];

  return (
    <section
      className="relative py-24 bg-[#0d0d0d] text-center overflow-hidden"
      aria-label="service"
    >
      <div className="container mx-auto px-4 relative z-20">
        {/* Header Section */}
        <p className="text-[#c9ab81] text-sm font-medium tracking-[3px] uppercase mb-4">
          Flavors For Royalty
        </p>

        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-3 h-3 border border-[#c9ab81] rotate-45" />
          <div className="w-8 h-8 border border-[#c9ab81] rotate-45 flex items-center justify-center">
            <div className="w-3 h-3 bg-[#c9ab81]" />
          </div>
          <div className="w-3 h-3 border border-[#c9ab81] rotate-45" />
        </div>

        <h2 className="text-5xl md:text-6xl text-white mb-4">
          We Offer Top Notch
        </h2>
        <p className="text-[#c9ab81] max-w-2xl mx-auto mb-16 leading-relaxed">
          Traditional pure vegetarian dishes prepared with care and hygiene.
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </ul>
      </div>

      {/* OPTIMIZED FLOATING SHAPES */}
      <FloatingShape src={img1} className="top-20 left-0 w-[346px]" delay={0} />
      <FloatingShape
        src={img1}
        className="bottom-20 right-0 w-[443px]"
        delay={2}
      />
    </section>
  );
};

// Extracted to avoid re-rendering the whole section on hover states
const FloatingShape = ({ src, className, delay }) => (
  <>
    <motion.img
      src={img1}
      width="246"
      height="412"
      loading="lazy"
      alt="shape"
      className="absolute top-20 left-0 w-[346px] h-[512px] pointer-events-none hidden lg:block"
      style={{
        filter:
          "brightness(0) saturate(100%) invert(77%) sepia(23%) saturate(634%) hue-rotate(344deg) brightness(24%) contrast(88%)",
      }}
      // animate={{
      //   y: [0, -30, 0],
      //   x: [0, 15, 0],
      // }}
      // transition={{
      //   duration: 8,
      //   repeat: Infinity,
      //   ease: "easeInOut",
      // }}
    />

    <motion.img
      src={img1}
      width="343"
      height="345"
      loading="lazy"
      alt="shape"
      className="absolute bottom-20 right-0 w-[443px] h-[545px] z-10 pointer-events-none hidden lg:block"
      style={{
        filter:
          "brightness(0) saturate(100%) invert(77%) sepia(23%) saturate(634%) hue-rotate(344deg) brightness(24%) contrast(88%)",
      }}
      // animate={{
      //   y: [0, -25, 0],
      //   x: [0, -20, 0],
      // }}
      // transition={{
      //   duration: 7,
      //   repeat: Infinity,
      //   ease: "easeInOut",
      // }}
    />
  </>
);

const ServiceCard = memo(({ service, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <li className={index === 1 ? "md:mt-24" : ""}>
      <motion.div
        className="relative group"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <div className="block relative pb-8 mb-7">
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[140px] h-full -z-10 bg-repeat opacity-30"
            style={{
              backgroundImage: "url('./assets/images/img-pattern.svg')",
              willChange: "transform, opacity",
            }}
            animate={{
              rotateY: isHovered ? 180 : 0,
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.6 }}
          />

          <motion.figure
            className="relative w-[285px] z-30 h-[336px] mx-auto overflow-hidden rounded-sm"
            animate={{ scale: isHovered ? 1.03 : 1 }}
          >
            <img
              src={service.image}
              width="285"
              height="336"
              loading="lazy"
              alt={service.alt}
              className="w-full h-full object-cover"
            />

            {/* Shine Effect: Uses opacity instead of complex movement for smoothness */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              initial={{ x: "-100%" }}
              animate={{ x: isHovered ? "100%" : "-100%" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </motion.figure>
        </div>

        <div className="z-40 relative">
          <h3 className="text-2xl text-white mb-3">
            <a href="#menu" className="hover:text-[#c9ab81] transition-colors">
              {service.title}
            </a>
          </h3>
          <a
            href="#menu"
            className="inline-block text-sm font-medium tracking-[3px] uppercase text-[#c9ab81] relative group"
          >
            View Menu
            <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-[#c9ab81] group-hover:w-full transition-all duration-300" />
          </a>
        </div>
      </motion.div>
    </li>
  );
});
export default ServiceSection;
