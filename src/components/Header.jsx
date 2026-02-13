// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link, useLocation } from "react-router-dom";

// const Header = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isVisible, setIsVisible] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);
//   const location = useLocation();

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;

//       if (currentScrollY > 50) {
//         setIsScrolled(true);
//         setIsVisible(currentScrollY < lastScrollY || currentScrollY < 100);
//       } else {
//         setIsScrolled(false);
//         setIsVisible(true);
//       }

//       setLastScrollY(currentScrollY);
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   // Close mobile menu when route changes
//   useEffect(() => {
//     setIsOpen(false);
//   }, [location.pathname]);

//   const menuItems = [
//     { name: "Home", path: "/" },
//     { name: "Menus", path: "/menus" },
//     { name: "About Us", path: "/about" },
//     { name: "Our Chefs", path: "/chefs" },
//     { name: "Contact", path: "/contact" },
//   ];

//   const isActivePath = (path) => {
//     return location.pathname === path;
//   };

//   return (
//     <>
//       <motion.header
//         className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
//           isScrolled
//             ? "bg-[#0c0c0c]/95 backdrop-blur-md shadow-lg"
//             : "bg-transparent"
//         }`}
//         initial={{ y: 0 }}
//         animate={{ y: isVisible ? 0 : -100 }}
//         transition={{ duration: 0.3 }}
//       >
//         <div className="container mx-auto px-4 py-6">
//           <div className="flex items-center justify-between">
//             <Link to="/" className="z-50">
//               <h1 className="text-4xl text-[#c9ab81] tracking-wider">SAV</h1>
//             </Link>

//             {/* Desktop Navigation */}
//             <nav className="hidden lg:flex items-center gap-8">
//               {menuItems.map((item, index) => (
//                 <Link
//                   key={index}
//                   to={item.path}
//                   className="relative group text-sm tracking-wider transition-colors block py-2"
//                 >
//                   <span
//                     className={`transition-colors ${
//                       isActivePath(item.path)
//                         ? "text-[#c9ab81]"
//                         : "text-[#a5a5a5] group-hover:text-[#c9ab81]"
//                     }`}
//                   >
//                     {item.name}
//                   </span>

//                   {/* Double parallel lines at bottom */}
//                   <div className="absolute -bottom-2 left-0 right-0 flex flex-col gap-1">
//                     <motion.div
//                       initial={{ scaleX: 0 }}
//                       animate={{
//                         scaleX: isActivePath(item.path) ? 1 : 0,
//                       }}
//                       transition={{ duration: 0.3 }}
//                       className="h-[2px] bg-[#c9ab81] origin-left"
//                     />
//                     <motion.div
//                       initial={{ scaleX: 0 }}
//                       animate={{
//                         scaleX: isActivePath(item.path) ? 1 : 0,
//                       }}
//                       transition={{ duration: 0.3, delay: 0.1 }}
//                       className="h-[2px] bg-[#c9ab81] origin-left"
//                     />
//                   </div>

//                   {/* Hover effect - double lines */}
//                   <div className="absolute -bottom-2 left-0 right-0 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
//                     {!isActivePath(item.path) && (
//                       <>
//                         <div className="h-[2px] bg-[#c9ab81]/50" />
//                         <div className="h-[2px] bg-[#c9ab81]/50" />
//                       </>
//                     )}
//                   </div>
//                 </Link>
//               ))}
//             </nav>

//             <a
//               href="#reservation"
//               className="hidden lg:block relative px-8 py-4 bg-[#c9ab81] text-[#0c0c0c] text-sm font-bold tracking-wider overflow-hidden group"
//             >
//               <span className="relative z-10 group-hover:text-white transition-colors">
//                 Book A Plan
//               </span>
//               <span className="absolute inset-0 bg-[#0c0c0c] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
//             </a>

//             {/* Mobile Menu Button */}
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="lg:hidden z-50 flex flex-col gap-1.5 w-8"
//               aria-label="Toggle menu"
//             >
//               <motion.span
//                 animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
//                 className="block w-full h-0.5 bg-[#c9ab81]"
//               />
//               <motion.span
//                 animate={{ opacity: isOpen ? 0 : 1 }}
//                 className="block w-full h-0.5 bg-[#c9ab81]"
//               />
//               <motion.span
//                 animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
//                 className="block w-full h-0.5 bg-[#c9ab81]"
//               />
//             </button>
//            </div>
//         </div>
//       </motion.header>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {isOpen && (
//           <>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setIsOpen(false)}
//               className="fixed inset-0 bg-black/80 z-30 lg:hidden"
//             />
//             <motion.nav
//               initial={{ x: "100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "100%" }}
//               transition={{ type: "tween", duration: 0.3 }}
//               className="fixed top-0 right-0 bottom-0 w-80 bg-[#0c0c0c] z-40 lg:hidden overflow-y-auto"
//             >
//               <div className="p-8 pt-24">
//                 <Link
//                   to="/"
//                   className="block mb-12"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   <h2 className="text-3xl text-[#c9ab81]">
//                     Sri Anna Venkateshwara
//                   </h2>
//                 </Link>

//                 <ul className="space-y-6 mb-12">
//                   {menuItems.map((item, index) => (
//                     <li key={index}>
//                       <Link
//                         to={item.path}
//                         onClick={() => setIsOpen(false)}
//                         className={`flex items-center gap-4 transition-colors group ${
//                           isActivePath(item.path)
//                             ? "text-[#c9ab81]"
//                             : "text-[#a5a5a5] hover:text-[#c9ab81]"
//                         }`}
//                       >
//                         <div
//                           className={`w-10 h-px bg-[#c9ab81] transition-opacity ${
//                             isActivePath(item.path)
//                               ? "opacity-100"
//                               : "opacity-50 group-hover:opacity-100"
//                           }`}
//                         />
//                         <span className="text-lg">{item.name}</span>
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>

//                 <div className="border-t border-[#c9ab81]/20 pt-8 space-y-4">
//                   <p className="text-2xl text-white">Visit Us</p>
//                   <p className="text-[#a5a5a5] text-sm leading-relaxed">
//                     Restaurant St, Delicious City,
//                     <br />
//                     London 9578, UK
//                   </p>
//                   <p className="text-[#a5a5a5] text-sm">
//                     Open: 9.30 am - 2.30pm
//                   </p>

//                     href="mailto:booking@sriannavenkateshwara.com"
//                     className="text-[#a5a5a5] text-sm hover:text-[#c9ab81] transition-colors block"
//                   <a>
//                     booking@sriannavenkateshwara.com
//                   </a>

//                   <div className="w-full h-px bg-[#c9ab81]/20 my-6" />

//                   <p className="text-sm text-[#a5a5a5] uppercase tracking-wider">
//                     Booking Request
//                   </p>

//                     <a href="tel:+88123123456"
//                     className="text-xl text-white hover:text-[#c9ab81] transition-colors block"
//                   >
//                     +88-123-123456
//                   </a>
//                 </div>
//               </div>
//             </motion.nav>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default Header;
// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link, useLocation } from "react-router-dom";

// const Header = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isVisible, setIsVisible] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);
//   const location = useLocation();

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;

//       if (currentScrollY > 50) {
//         setIsScrolled(true);
//         setIsVisible(currentScrollY < lastScrollY || currentScrollY < 100);
//       } else {
//         setIsScrolled(false);
//         setIsVisible(true);
//       }

//       setLastScrollY(currentScrollY);
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   // Close mobile menu when route changes
//   useEffect(() => {
//     setIsOpen(false);
//   }, [location.pathname]);

//   const menuItems = [
//     { name: "Home", path: "/" },
//     { name: "Menus", path: "/menus" },
//     { name: "About Us", path: "/about" },
//     { name: "Our Chefs", path: "/chefs" },
//     { name: "Contact", path: "/contact" },
//   ];

//   const isActivePath = (path) => {
//     return location.pathname === path;
//   };

//   return (
//     <>
//       <motion.header
//         className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
//           isScrolled
//             ? "bg-[#0c0c0c]/95 backdrop-blur-md shadow-lg"
//             : "bg-transparent"
//         }`}
//         initial={{ y: 0 }}
//         animate={{ y: isVisible ? 0 : -100 }}
//         transition={{ duration: 0.3 }}
//       >
//         <div className="container mx-auto px-4 py-6">
//           <div className="flex items-center justify-between">
//             <Link to="/" className="z-50">
//               <h1 className="text-4xl text-[#c9ab81] tracking-wider">SAV</h1>
//             </Link>

//             {/* Desktop Navigation */}
//             <nav className="hidden lg:flex items-center gap-8">
//               {menuItems.map((item, index) => (
//                 <Link
//                   key={index}
//                   to={item.path}
//                   className="relative group text-sm tracking-wider transition-colors block py-2"
//                 >
//                   <span
//                     className={`transition-colors ${
//                       isActivePath(item.path)
//                         ? "text-[#c9ab81]"
//                         : "text-[#a5a5a5] group-hover:text-[#c9ab81]"
//                     }`}
//                   >
//                     {item.name}
//                   </span>

//                   {/* Double parallel lines at bottom */}
//                   <div className="absolute -bottom-2 left-0 right-0 flex flex-col gap-1">
//                     <motion.div
//                       initial={{ scaleX: 0 }}
//                       animate={{
//                         scaleX: isActivePath(item.path) ? 1 : 0,
//                       }}
//                       transition={{ duration: 0.3 }}
//                       className="h-[2px] bg-[#c9ab81] origin-left"
//                     />
//                     <motion.div
//                       initial={{ scaleX: 0 }}
//                       animate={{
//                         scaleX: isActivePath(item.path) ? 1 : 0,
//                       }}
//                       transition={{ duration: 0.3, delay: 0.1 }}
//                       className="h-[2px] bg-[#c9ab81] origin-left"
//                     />
//                   </div>

//                   {/* Hover effect - double lines */}
//                   <div className="absolute -bottom-2 left-0 right-0 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
//                     {!isActivePath(item.path) && (
//                       <>
//                         <div className="h-[2px] bg-[#c9ab81]/50" />
//                         <div className="h-[2px] bg-[#c9ab81]/50" />
//                       </>
//                     )}
//                   </div>
//                 </Link>
//               ))}
//             </nav>

//             <a
//               href="#reservation"
//               className="hidden lg:block relative px-8 py-4 bg-[#c9ab81] text-[#0c0c0c] text-sm font-bold tracking-wider overflow-hidden group"
//             >
//               <span className="relative z-10 group-hover:text-white transition-colors">
//                 Book A Plan
//               </span>
//               <span className="absolute inset-0 bg-[#0c0c0c] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
//             </a>

//             {/* Mobile Menu Button */}
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="lg:hidden z-50 flex flex-col gap-1.5 w-8"
//               aria-label="Toggle menu"
//             >
//               <motion.span
//                 animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
//                 className="block w-full h-0.5 bg-[#c9ab81]"
//               />
//               <motion.span
//                 animate={{ opacity: isOpen ? 0 : 1 }}
//                 className="block w-full h-0.5 bg-[#c9ab81]"
//               />
//               <motion.span
//                 animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
//                 className="block w-full h-0.5 bg-[#c9ab81]"
//               />
//             </button>
//            </div>
//         </div>
//       </motion.header>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {isOpen && (
//           <>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setIsOpen(false)}
//               className="fixed inset-0 bg-black/80 z-30 lg:hidden"
//             />
//             <motion.nav
//               initial={{ x: "100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "100%" }}
//               transition={{ type: "tween", duration: 0.3 }}
//               className="fixed top-0 right-0 bottom-0 w-80 bg-[#0c0c0c] z-40 lg:hidden overflow-y-auto"
//             >
//               <div className="p-8 pt-24">
//                 <Link
//                   to="/"
//                   className="block mb-12"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   <h2 className="text-3xl text-[#c9ab81]">
//                     Sri Anna Venkateshwara
//                   </h2>
//                 </Link>

//                 <ul className="space-y-6 mb-12">
//                   {menuItems.map((item, index) => (
//                     <li key={index}>
//                       <Link
//                         to={item.path}
//                         onClick={() => setIsOpen(false)}
//                         className={`flex items-center gap-4 transition-colors group ${
//                           isActivePath(item.path)
//                             ? "text-[#c9ab81]"
//                             : "text-[#a5a5a5] hover:text-[#c9ab81]"
//                         }`}
//                       >
//                         <div
//                           className={`w-10 h-px bg-[#c9ab81] transition-opacity ${
//                             isActivePath(item.path)
//                               ? "opacity-100"
//                               : "opacity-50 group-hover:opacity-100"
//                           }`}
//                         />
//                         <span className="text-lg">{item.name}</span>
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>

//                 <div className="border-t border-[#c9ab81]/20 pt-8 space-y-4">
//                   <p className="text-2xl text-white">Visit Us</p>
//                   <p className="text-[#a5a5a5] text-sm leading-relaxed">
//                     Restaurant St, Delicious City,
//                     <br />
//                     London 9578, UK
//                   </p>
//                   <p className="text-[#a5a5a5] text-sm">
//                     Open: 9.30 am - 2.30pm
//                   </p>

//                     href="mailto:booking@sriannavenkateshwara.com"
//                     className="text-[#a5a5a5] text-sm hover:text-[#c9ab81] transition-colors block"
//                   <a>
//                     booking@sriannavenkateshwara.com
//                   </a>

//                   <div className="w-full h-px bg-[#c9ab81]/20 my-6" />

//                   <p className="text-sm text-[#a5a5a5] uppercase tracking-wider">
//                     Booking Request
//                   </p>

//                     <a href="tel:+88123123456"
//                     className="text-xl text-white hover:text-[#c9ab81] transition-colors block"
//                   >
//                     +88-123-123456
//                   </a>
//                 </div>
//               </div>
//             </motion.nav>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default Header;

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/images/logo.png"
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Optimization: Only run logic if scroll has actually moved significant distance
      if (Math.abs(currentScrollY - lastScrollY) < 5) return;

      if (currentScrollY > 50) {
        setIsScrolled(true);
        // Hide when scrolling down, show when scrolling up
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

  useEffect(() => {
    setIsOpen(false);
    // Ensure body isn't locked if menu is closed via route change
    document.body.style.overflow = "unset";
  }, [location.pathname]);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Menus", path: "/menus" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActivePath = (path) => location.pathname === path;

  return (
    <>
      <motion.header
        // Increased z-index to 100 to ensure it's above everything else
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          isScrolled
            ? "bg-[#0c0c0c]/95 backdrop-blur-md shadow-lg py-4"
            : "bg-transparent py-6"
        }`}
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -120 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link to="/" className="flex items-center gap-3 z-[110]">
              <img 
                className={`transition-all duration-300 ${isScrolled ? 'w-12 h-12' : 'w-16 h-16'}`} 
                src={logo} 
                alt="Sri Anna Venkateshwara Logo" 
              />
              <div>
                <h1 className={`font-['Forum'] text-[#c9ab81] transition-all duration-300 ${isScrolled ? 'text-2xl' : 'text-3xl'}`}>
                  Sri Anna Venkateshwara
                </h1>
                <p className="text-white text-center text-[10px] tracking-[0.3em] uppercase">
                  YOUR NEXT DOOR CLOUD KITCHEN
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10">
              {menuItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className="relative group"
                >
                  <span
                    className={`text-sm tracking-[0.2em] uppercase transition-colors ${
                      isActivePath(item.path)
                        ? "text-[#c9ab81]"
                        : "text-[#9e9e9e] group-hover:text-[#c9ab81]"
                    }`}
                  >
                    {item.name}
                  </span>

                  {/* Active Indicator */}
                  <motion.div
                    initial={false}
                    animate={{ scaleX: isActivePath(item.path) ? 1 : 0 }}
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#c9ab81] origin-left"
                  />
                </Link>
              ))}
            </nav>

            {/* CTA & Mobile Menu Button */}
            <div className="flex items-center gap-6">
              <a
                href="tel:+919876543210"
                className="hidden lg:block px-8 py-3 border-2 border-[#c9ab81] bg-transparent text-[#c9ab81] text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#c9ab81] hover:text-black transition-all duration-300"
              >
                BOOK A  PLAN
              </a>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden z-[110] flex flex-col gap-1.5 w-8"
                aria-label="Toggle menu"
              >
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
                  className="block w-full h-0.5 bg-[#c9ab81]"
                />
                <motion.span
                  animate={{ opacity: isOpen ? 0 : 1 }}
                  className="block w-full h-0.5 bg-[#c9ab81]"
                />
                <motion.span
                  animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
                  className="block w-full h-0.5 bg-[#c9ab81]"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay set to z-105 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[105] lg:hidden"
            />
            {/* Panel set to z-110 */}
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-[#0c0c0c] z-[110] lg:hidden overflow-y-auto"
            >
              <div className="p-8 pt-28">
                <Link
                  to="/"
                  className="block mb-12"
                  onClick={() => setIsOpen(false)}
                >
                  <h2 className="text-2xl text-[#c9ab81] font-serif">
                    Sri Anna Venkateshwara
                  </h2>
                </Link>

                <ul className="space-y-6 mb-12">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-4 group ${
                          isActivePath(item.path)
                            ? "text-[#c9ab81]"
                            : "text-[#a5a5a5]"
                        }`}
                      >
                        <div
                          className={`h-px bg-[#c9ab81] transition-all duration-300 ${
                            isActivePath(item.path)
                              ? "w-10 opacity-100"
                              : "w-6 opacity-40 group-hover:w-10 group-hover:opacity-100"
                          }`}
                        />
                        <span className="text-xl tracking-widest uppercase  font-light">
                          {item.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#c9ab81]/20 pt-8 space-y-6">
                  <div>
                    <p className="text-lg text-white mb-2">Visit Us</p>
                    <p className="text-[#a5a5a5] text-sm leading-relaxed">
                      Saravanampatti, Coimbatore,
                      <br /> Tamil Nadu, India
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-[#c9ab81] uppercase tracking-[0.2em] mb-2">
                      Booking Request
                    </p>
                    <a
                      href="tel:+919876543210"
                      className="text-xl text-white hover:text-[#c9ab81] transition-colors"
                    >
                      +91 98765 43210
                    </a>
                    <a
                      href="mailto:booking@sriannavenkateshwara.com"
                      className="text-[#a5a5a5] text-sm block mt-2 hover:text-[#c9ab81]"
                    >
                      booking@sriannavenkateshwara.com
                    </a>
                  </div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
