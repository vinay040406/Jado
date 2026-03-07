import React from "react";
import Hero from "../components/hero/Hero"
import Services from "../components/services/Services";
import About from "../components/about/About";
import Subject from "../components/subject/Subject";
import Contact from "../components/contact//Contact";
import Footer from "../components/common/Footer";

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
