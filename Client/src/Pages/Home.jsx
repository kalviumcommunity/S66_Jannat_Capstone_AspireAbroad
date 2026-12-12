import React from 'react';
import MainNav from '../components/MainNav';
import Carousel from '../components/Carousel';
import Countries from '../components/Countries';
import EligibilityCalculator from '../components/EligibilityCalculator';
import Reasons from '../components/Reasons';
import CountryFAQSection from '../components/FAQPage';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <MainNav />
      <Carousel />
      <Countries />
      <EligibilityCalculator />
      <Reasons />
      <CountryFAQSection />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Home;
