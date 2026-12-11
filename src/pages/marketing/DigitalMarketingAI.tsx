import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Award } from "lucide-react";
import { Link } from "react-router-dom";

const DigitalMarketingAI = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <div className="bg-gradient-to-r from-empower-red to-empower-green py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Digital Marketing Boot Camp Using AI</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Become an ads management expert and learn to manage ads on Facebook, Manychat, and other platforms using AI.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-6">Program Overview</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our Digital Marketing Boot Camp Using AI is designed to teach you how to leverage artificial intelligence to enhance your digital marketing campaigns. Learn how to automate and optimize your marketing efforts across multiple platforms.
              </p>
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">What You'll Learn</h3>
                <ul className="space-y-3">
                  {[
                    "AI-Powered Content Creation",
                    "Facebook Ads Automation",
                    "Instagram Marketing Strategy",
                    "Chatbot Marketing with Manychat",
                    "AI Analytics & Reporting",
                    "Predictive Marketing Models",
                    "Automated Customer Journeys",
                    "Personalization at Scale",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-empower-green mr-2 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">Program Structure</h3>
                <p className="text-gray-600 mb-4">
                  The program is structured to provide hands-on training in AI-driven digital marketing:
                </p>
                <ul className="space-y-3">
                  {[
                    "10-week intensive curriculum with structured learning path",
                    "10 live interactive sessions (bi-weekly)",
                    "Hands-on experience with AI marketing tools",
                    "Real campaign management using AI platforms",
                    "Access to premium AI marketing software",
                    "Final project: Build an automated marketing system",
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
                  After completing this program, you'll be qualified for roles such as:
                </p>
                <ul className="space-y-3">
                  {[
                    "AI Marketing Specialist",
                    "Digital Marketing Manager",
                    "Social Media Ads Manager",
                    "Marketing Automation Consultant",
                    "Freelance AI Marketing Expert",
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
                  the EMPOWER Org Digital Marketing AI Certification, recognized by our industry partners.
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
                    <p className="text-lg">June 01, 2025</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">Duration</h4>
                    <p className="text-lg">10 Weeks</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">Class Timing</h4>
                    <p className="text-lg">Weekends (Saturday & Sunday)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">Mode Of Training</h4>
                    <p className="text-lg">Online</p>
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
                        "10 weeks of comprehensive training",
                        "24/7 access to learning materials",
                        "Hands-on projects with real-world applications",
                        "Career counseling and job placement assistance",
                        "Industry-recognized certification",
                        "Access to premium AI marketing tools",
                        "Networking opportunities with marketing professionals",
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
                      <p className="text-sm text-gray-500">AI Marketing Specialist</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "The Digital Marketing AI Boot Camp at EMPOWER Org transformed my approach to advertising. Automating campaigns with AI saved me hours and boosted ROI."
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Ready to Master AI-Driven Marketing?</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Join EMPOWER’s Digital Marketing Boot Camp Using AI and optimize campaigns with cutting-edge technology.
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

export default DigitalMarketingAI;