import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BookCall = () => {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-64 h-64 bg-empower-red/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-empower-green/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fade-in">
                <span className="gradient-text bg-gradient-to-r from-empower-red to-empower-green bg-clip-text text-transparent">
                  Book a Call
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-up">
                Schedule a free consultation with our experts to discuss your goals
              </p>
              <div className="h-1 w-24 bg-gradient-to-r from-empower-red to-empower-green mx-auto mt-6 rounded-full animate-fade-in"></div>
            </div>

            {/* Cal.com Embed */}
            <div className="bg-white p-8 rounded-lg shadow-2xl backdrop-blur-sm bg-opacity-90 transform hover:scale-[1.02] transition-all duration-300">
              <iframe
                src="https://cal.com/empowerx-pycdqd/15min"
                className="w-full h-[900px] border-0"
                title="EmpowerX 15-minute booking"
              ></iframe>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default BookCall;