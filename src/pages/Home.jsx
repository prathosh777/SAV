import React from 'react';
import HeroSlider from '../components/HeroSlider';
import ServiceSection from '../components/ServiceSection';
import AboutSection from '../components/AboutSection';
import MenuSection from '../components/MenuSection';
import FeaturesSection from '../components/FeaturesSection';

const Home = () => {
  return (
    <>
      <HeroSlider />
      <ServiceSection />
      <AboutSection />
      <MenuSection />
      <FeaturesSection />
    </>
  );
};

export default Home;