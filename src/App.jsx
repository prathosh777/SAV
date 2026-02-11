// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// // Components
// import Preloader from './components/Preloader';
// import Header from './components/Header';
// import Footer from './components/Footer';
// import BackToTop from './components/BackToTop';

// // Pages
// import Home from './pages/Home';
// // Note: Create placeholder files for these if you haven't yet
// import Menu from './pages/Menu'; 
// import About from './pages/About';
// import Contact from './pages/Contact';

// export default function App() {
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     // Artificial delay for preloader
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 2000);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <Router>
//       <div className="bg-[#0c0c0c] min-h-screen">
//         <Preloader isLoading={isLoading} />
        
//         {/* Header stays visible on all pages */}
//         <Header />
        
//         <main>
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/menus" element={<Menu />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//           </Routes>
//         </main>
        
//         {/* Footer stays visible on all pages */}
//         <Footer />
        
//         <BackToTop />
//       </div>
//     </Router>
//   );
// }
import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

// Components
import Preloader from './components/Preloader';
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

// Pages
import Home from './pages/Home';
import Menu from './pages/Menu'; 
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-[#0c0c0c] min-h-screen">
      <Preloader isLoading={isLoading} />
      
      {/* Header now works because it's inside the Router from main.jsx */}
      <Header />
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menus" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      
      <Footer />
      <BackToTop />
    </div>
  );
}