import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import FeaturedProducts from './components/FeaturedProducts';
import CuratedCollections from './components/CuratedCollections';
import TestimonialsSection from './components/TestimonialsSection';
import InnovationLab from './components/InnovationLab';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';

const Homepage = () => {
  return (
    <>
      <Helmet>
        <title>GadgetVault - Premium Technology That Transforms</title>
        <meta 
          name="description" 
          content="Discover curated premium gadgets at GadgetVault. From smartphones to smart home devices, we offer cutting-edge technology with expert curation and exceptional service." 
        />
        <meta name="keywords" content="premium gadgets, technology, smartphones, laptops, smart home, curated tech" />
        <meta property="og:title" content="GadgetVault - Premium Technology That Transforms" />
        <meta property="og:description" content="Curated excellence meets innovative design. Discover premium gadgets that enhance your digital lifestyle." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/homepage" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          <HeroSection />
          <FeaturedProducts />
          <CuratedCollections />
          <TestimonialsSection />
          <InnovationLab />
          <SocialProof />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Homepage;