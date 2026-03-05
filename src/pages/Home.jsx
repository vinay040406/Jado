import React from "react";
import { Hero } from "../components/Hero";
import Services from "../components/Services";
import About from "../components/About";
import Subject from "../components/Subject";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Subject />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
