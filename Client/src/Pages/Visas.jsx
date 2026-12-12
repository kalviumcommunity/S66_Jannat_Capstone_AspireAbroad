import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import CountryNav from '../components/CountryNav';
import Visatypes from '../components/Visatypes';
import ProcessImg from '../components/ProcessImg';
import Footer from '../components/Footer';

const Visas = () => {
  const { country } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [country]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <CountryNav name={country} />
      <main className="flex-grow">
        <Visatypes country={country} />
        <ProcessImg />
      </main>
      <Footer />
    </div>
  );
};

export default Visas;
