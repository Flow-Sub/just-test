import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-empower-red to-empower-green py-24 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80">
                Welcome to Empower
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-fade-in-up">
              Unleashing Potential, Creating Futures
            </p>
            <div className="mt-8 animate-fade-in-up delay-100">
              <div className="inline-flex items-center justify-center space-x-4">
                <div className="h-1 w-16 bg-white/50 rounded-full"></div>
                <div className="h-1 w-16 bg-white rounded-full"></div>
                <div className="h-1 w-16 bg-white/50 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <section className="py-20 relative">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-empower-red/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-empower-green/5 rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-empower-red/20 to-empower-green/20 rounded-2xl blur-md group-hover:blur-lg transition-all duration-300"></div>
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format" 
                  alt="EMPOWER Org Team" 
                  className="relative rounded-xl shadow-2xl transform group-hover:-translate-y-2 transition-all duration-300"
                  loading="lazy"
                />
              </div>
              
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-8 relative inline-block">
                  <span className="relative z-10">Our Story</span>
                  <span className="absolute bottom-0 left-0 w-full h-2 bg-empower-red/30 -z-0"></span>
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    At <span className="font-semibold text-empower-red">Empower</span>, we believe in more than just business — we believe in building futures. As a global provider of comprehensive ecommerce solutions, digital marketing services, and cutting-edge IT solutions, we are dedicated to helping businesses thrive in the digital era.
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    But what truly sets Empower apart is our commitment to uplifting people. We are not just a service provider — we are a movement. Our mission is to equip and empower youth worldwide by offering hands-on, real-world training in digital skills — from ecommerce mastery and marketing strategies to advanced IT and software development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 relative inline-block">
                <span className="relative z-10">Our Services</span>
                <span className="absolute bottom-0 left-0 w-full h-2 bg-empower-green/30 -z-0"></span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive solutions to help your business succeed in the digital era
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Ecommerce Growth & Management",
                  description: "From store setup to scaling, we provide end-to-end ecommerce solutions to drive growth and efficiency.",
                  icon: "🛒"
                },
                {
                  title: "Digital Marketing & Brand Visibility",
                  description: "Boost your online presence with our expert digital marketing strategies and SEO services.",
                  icon: "📈"
                },
                {
                  title: "Web Design & Development",
                  description: "Create stunning, user-friendly websites tailored to your business needs.",
                  icon: "💻"
                },
                {
                  title: "Software & Application Development",
                  description: "Build custom software and applications to streamline your operations and enhance user experiences.",
                  icon: "🔧"
                },
                {
                  title: "Complete IT Solutions",
                  description: "Comprehensive IT solutions designed to meet your unique business challenges and goals.",
                  icon: "🛠️"
                },
                {
                  title: "Youth Empowerment Training",
                  description: "Through our free training programs, we aim to break financial barriers and open doors to financial independence.",
                  icon: "🎓"
                }
              ].map((service, index) => (
                <div 
                  key={index}
                  className="relative group overflow-hidden rounded-xl shadow-lg bg-white hover:shadow-xl transition-all duration-300"
                >
                  <div className={`absolute top-0 left-0 w-full h-1 ${index % 3 === 0 ? 'bg-empower-red' : index % 3 === 1 ? 'bg-empower-green' : 'bg-gray-800'}`}></div>
                  <div className="p-8">
                    <div className={`text-4xl mb-6 ${index % 3 === 0 ? 'text-empower-red' : index % 3 === 1 ? 'text-empower-green' : 'text-gray-800'}`}>
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-gradient-to-br from-empower-red/90 to-empower-red">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                Our Mission
              </h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                Empower. Enable. Elevate. Let's grow, together.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Practical Education",
                  description: "We believe in learning by doing. Our programs are designed with real-world applications in mind, giving students the skills they need to succeed immediately."
                },
                {
                  title: "Ongoing Support",
                  description: "Learning doesn't end when the course does. We provide continued mentorship and community support to help our graduates overcome challenges."
                },
                {
                  title: "Building Communities",
                  description: "At Empower, we don't just build businesses — we build confidence, careers, and communities."
                }
              ].map((mission, index) => (
                <div 
                  key={index}
                  className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-8 transform hover:-translate-y-2 transition-all duration-300"
                >
                  <div className={`w-12 h-1 mb-6 ${index % 3 === 0 ? 'bg-empower-red' : index % 3 === 1 ? 'bg-empower-green' : 'bg-gray-800'}`}></div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900">{mission.title}</h3>
                  <p className="text-gray-700">{mission.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 relative inline-block">
                <span className="relative z-10">Meet Our Team</span>
                <span className="absolute bottom-0 left-0 w-full h-2 bg-empower-green/30 -z-0"></span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A dedicated group of professionals with extensive industry experience
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((index) => (
                <div 
                  key={index} 
                  className="text-center group transform hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="relative mb-6 mx-auto w-40 h-40 bg-gray-200 rounded-full overflow-hidden shadow-lg group-hover:shadow-xl">
                    <img 
                      src={`https://randomuser.me/api/portraits/${index % 2 === 0 ? 'men' : 'women'}/${index + 20}.jpg`}
                      alt="Team Member"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Team Member {index}</h3>
                  <p className="text-sm text-empower-red font-medium mb-2">Position Title</p>
                  <p className="text-xs text-gray-500 max-w-xs mx-auto">Short bio or description of expertise goes here.</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;