
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Code, Monitor, Layout, Users, Award } from "lucide-react";
import { Link } from "react-router-dom";

const WebDevelopment = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <div className="bg-gradient-to-r from-empower-red to-empower-green py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Web Development Certification</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Learn to build modern, responsive websites and web applications
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-6">Program Overview</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our comprehensive Web Development certification program equips you with the skills to design 
                and develop modern websites and web applications. From front-end design to back-end functionality, 
                you'll learn everything you need to become a professional web developer.
              </p>
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">What You'll Learn</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center mb-4">
                      <Code className="h-8 w-8 text-empower-red mr-3" />
                      <h4 className="text-lg font-semibold">Front-End Development</h4>
                    </div>
                    <ul className="space-y-2">
                      {[
                        "HTML5 structure and semantics",
                        "CSS3 and modern styling techniques",
                        "JavaScript fundamentals and ES6+",
                        "React.js for interactive UIs",
                        "Responsive design principles"
                      ].map((item, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-empower-green mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center mb-4">
                      <Monitor className="h-8 w-8 text-empower-red mr-3" />
                      <h4 className="text-lg font-semibold">Back-End Development</h4>
                    </div>
                    <ul className="space-y-2">
                      {[
                        "Node.js and Express.js",
                        "RESTful API development",
                        "Database design (SQL and NoSQL)",
                        "Authentication and authorization",
                        "Server deployment and management"
                      ].map((item, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-empower-green mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center mb-4">
                      <Layout className="h-8 w-8 text-empower-red mr-3" />
                      <h4 className="text-lg font-semibold">UI/UX Fundamentals</h4>
                    </div>
                    <ul className="space-y-2">
                      {[
                        "Design principles for the web",
                        "User experience best practices",
                        "Wireframing and prototyping",
                        "Accessibility standards",
                        "Performance optimization"
                      ].map((item, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-empower-green mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center mb-4">
                      <Users className="h-8 w-8 text-empower-red mr-3" />
                      <h4 className="text-lg font-semibold">Professional Skills</h4>
                    </div>
                    <ul className="space-y-2">
                      {[
                        "Git and version control",
                        "Project management for developers",
                        "Agile development methodologies",
                        "Technical documentation",
                        "Collaborative coding practices"
                      ].map((item, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-empower-green mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">Program Structure</h3>
                <p className="text-gray-600 mb-4">
                  Our Web Development certification program is structured to provide both theoretical knowledge and practical skills:
                </p>
                <ul className="space-y-3">
                  {[
                    "3-month intensive curriculum with structured learning path",
                    "24 live interactive sessions (2 per week)",
                    "Hands-on projects building real websites and applications",
                    "Individual and group coding assignments",
                    "Portfolio development throughout the program",
                    "Final capstone project with client simulation"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-empower-green mr-2 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">Career Opportunities</h3>
                <p className="text-gray-600 mb-4">
                  After completing this certification, you'll be qualified for roles such as:
                </p>
                <ul className="space-y-3">
                  {[
                    "Front-End Developer",
                    "Back-End Developer",
                    "Full-Stack Developer",
                    "Web Application Developer",
                    "UI Developer",
                    "Freelance Web Developer"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-empower-green mr-2 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-8">
                <div className="flex items-center mb-4">
                  <Award className="h-8 w-8 text-empower-red mr-3" />
                  <h3 className="text-xl font-semibold">Certification</h3>
                </div>
                <p className="text-gray-600">
                  Upon successful completion of the program and passing the final assessment, you'll receive 
                  the EMPOWER Org Web Development Certification, recognized by our industry partners and 
                  employers. This certification validates your skills and knowledge in modern web development.
                </p>
              </div>
            </div>
            
            <div>
              <div className="bg-white rounded-lg shadow-xl overflow-hidden sticky top-24">
                <div className="bg-gradient-to-r from-empower-red to-empower-green p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Program Details</h3>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-700">Starting From</h4>
                    <p className="text-lg">Apr 29, 2025</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-700">Duration</h4>
                    <p className="text-lg">3 months</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-700">Class Timing</h4>
                    <p className="text-lg">To be mutually decided with students</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-700">Mode Of Training</h4>
                    <p className="text-lg">Online & On Campus</p>
                  </div>
                  
                  <div className="pt-2">
                    <h4 className="font-bold text-2xl text-empower-red">45,000 PKR</h4>
                  </div>
                  
                  <Link to="/apply" className="block">
                    <Button className="w-full btn-cta text-lg py-6">Apply Now</Button>
                  </Link>
                  
                  <div className="border-t pt-4 mt-4">
                    <h4 className="font-semibold mb-2">What's Included:</h4>
                    <ul className="space-y-2">
                      {[
                        "3 months of comprehensive training",
                        "24/7 access to learning materials",
                        "Hands-on projects with real-world applications",
                        "Career counseling and job placement assistance",
                        "Industry-recognized certification",
                        "Portfolio development guidance",
                        "Networking opportunities with tech companies"
                      ].map((item, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-empower-green mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Students' Success Stories</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                      <img 
                        src={`https://randomuser.me/api/portraits/${index % 2 === 0 ? 'men' : 'women'}/${index + 40}.jpg`}
                        alt="Student"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold">Student Name</h4>
                      <p className="text-sm text-gray-500">Web Developer at Tech Company</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "The Web Development program at EMPOWER Org completely transformed my career. 
                    I went from having no coding experience to landing a job as a junior developer 
                    within a month of completing the certification. The hands-on approach and 
                    supportive instructors made all the difference."
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Ready to Start Your Web Development Journey?</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Join our certification program and gain the skills to build modern web applications.
              </p>
            </div>
            
            <div className="flex justify-center">
              <Link to="/apply">
                <Button size="lg" className="btn-cta">Apply Now</Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default WebDevelopment;
