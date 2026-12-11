import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Programs from "@/components/Programs";
import Services from "@/components/Services";
import About from "@/components/About";
import Location from "@/components/Location";
import BookCall from "@/components/BookCall"; // Now Contact Us
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen home-page">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Programs />
        <Services />
        <About />
        <Location />
        <section id="contact-us">
          <BookCall />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;