
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Paintbrush, Smartphone, FileCode } from "lucide-react";
import { Link } from "react-router-dom";

const certifications = [
  {
    id: "web-development",
    title: "Web Development",
    duration: "3 months",
    description: "Comprehensive training in HTML, CSS, JavaScript, React, and more to build responsive, dynamic websites.",
    icon: Code,
    startDate: "April 29, 2025",
    slug: "web-development"
  },
  {
    id: "python",
    title: "Python Programming",
    duration: "2 months",
    description: "Learn Python programming from basics to advanced concepts including data analysis and automation.",
    icon: FileCode,
    startDate: "April 29, 2025",
    slug: "python"
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    duration: "2.5 months",
    description: "Master Adobe Creative Suite and design principles to create stunning graphics for print and digital media.",
    icon: Paintbrush,
    startDate: "May 05, 2025",
    slug: "graphic-design"
  },
  {
    id: "app-development",
    title: "App Development",
    duration: "4 months",
    description: "Build cross-platform mobile applications using React Native for iOS and Android devices.",
    icon: Smartphone,
    startDate: "May 10, 2025",
    slug: "app-development"
  }
];

const Certifications = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <div className="bg-gradient-to-r from-empower-red to-empower-green py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Certification Programs</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Gain in-demand technical skills for today's digital economy
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Technical Certification Tracks</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Industry-recognized training programs taught by experienced professionals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certifications.map((cert) => (
              <Card key={cert.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all">
                <CardHeader className="bg-gradient-to-r from-empower-red to-empower-green p-6">
                  <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <cert.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-white text-2xl">{cert.title}</CardTitle>
                  <p className="text-white/80 mt-2">Duration: {cert.duration}</p>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="mb-4">{cert.description}</p>
                  <p className="text-sm text-gray-500 mb-4">Starts: {cert.startDate}</p>
                  <div className="mt-6 flex justify-between items-center">
                    <Link to={`/certifications/${cert.slug}`}>
                      <Button variant="outline">Learn More</Button>
                    </Link>
                    <Link to="/apply">
                      <Button className="btn-cta">Apply Now</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Why Choose Our Certifications?</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-gradient-to-r from-empower-red to-empower-green w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Industry-Relevant Curriculum</h3>
                  <p className="text-gray-600">
                    Our courses are designed in collaboration with industry professionals to teach the skills employers are looking for.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="bg-gradient-to-r from-empower-red to-empower-green w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                      <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Hands-On Projects</h3>
                  <p className="text-gray-600">
                    Build a portfolio of real projects that demonstrate your skills to potential employers or clients.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="bg-gradient-to-r from-empower-red to-empower-green w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Job Placement Support</h3>
                  <p className="text-gray-600">
                    Receive guidance on job searching, interview preparation, and connections to our employer network.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Certifications;
