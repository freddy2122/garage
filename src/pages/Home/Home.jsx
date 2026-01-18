import React from 'react';
import Hero from '../../components/Hero/Hero';
import PourquoiNous from '../../components/PourquoiNous/PourquoiNous';
import Temoignages from '../../components/Temoignages/Temoignages';
import CTA from '../../components/CTA/CTA';

const Home = () => {
  return (
    <div className="w-full">
      <Hero />
      <PourquoiNous />
      <Temoignages />
      <CTA />
    </div>
  );
};

export default Home;
