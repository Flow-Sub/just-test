import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Award } from "lucide-react";
import { Link } from "react-router-dom";

const AmazonUae = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <div className="bg-gradient-to-r from-empower-red to-empower-green py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Amazon UAE Mastery Bootcamp</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Master e-commerce on Amazon UAE and Noon Marketplace with expert strategies for the Gulf market.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-6">Program Overview</h2>
              <p className="text-lg text-gray-600 mb-6">
                The Amazon UAE Mastery Bootcamp by EMPOWER is a comprehensive 12-class course designed to equip you with the skills to excel in e-commerce on Amazon UAE and Noon Marketplace. Learn product hunting, sourcing, listing, and advanced marketing strategies tailored for the Gulf region.
              </p>
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">What You'll Learn</h3>
                <ul className="space-y-3">
                  {[
                    "Introduction to eCommerce & Amazon UAE",
                    "Company and Trademark Registration",
                    "Advanced Product Hunting Techniques",
                    "Local and Alibaba Sourcing Strategies",
                    "Product Listing Optimization",
                    "Shipping and 3PL Logistics",
                    "PPC Campaigns and Product Launch",
                    "Noon Marketplace Selling Strategies",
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
                  The bootcamp is structured to provide hands-on training over 2.5 months with 1 year of support:
                </p>
                <ul className="space-y-3">
                  {[
                    "2.5-month intensive curriculum with 12 classes",
                    "Hands-on sessions with e-commerce experts",
                    "Access to Enablers Product Approval System",
                    "Private community support on Facebook",
                    "Practical assignments on product hunting and listing",
                    "Final project: Launch a product on Amazon UAE",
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
                    "Amazon UAE Seller",
                    "Noon Marketplace Specialist",
                    "E-Commerce Manager",
                    "Product Sourcing Consultant",
                    "Freelance E-Commerce Expert",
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
                  the EMPOWER Org Amazon UAE Mastery Certification, recognized by our industry partners.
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
                    <p className="text-lg">2.5 Months + 1 Year Support</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">Class Timing</h4>
                    <p className="text-lg">Mutually decided with students</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">Mode Of Training</h4>
                    <p className="text-lg">Online & On Campus</p>
                  </div>
                  <div className="pt-2">
                    <h4 className="font-bold text-2xl text-empower-red"><s>45,000 PKR</s> 42,000 PKR with discount</h4>
                  </div>
                  <Link to="/apply" className="block">
                    <Button className="w-full btn-cta text-lg py-6">Apply Now</Button>
                  </Link>
                  <div className="border-t pt-4 mt-4">
                    <h4 className="font-semibold mb-2">What's Included:</h4>
                    <ul className="space-y-2">
                      {[
                        "2.5 months of comprehensive training",
                        "1 year of ongoing support",
                        "Hands-on projects with real-world applications",
                        "Career counseling and job placement assistance",
                        "Industry-recognized certification",
                        "Access to Enablers Product Approval System",
                        "Networking opportunities with e-commerce professionals",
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
                      <p className="text-sm text-gray-500">Amazon UAE Seller</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "The Amazon UAE Mastery Bootcamp at EMPOWER Org helped me launch my first product successfully. The Gulf-specific strategies were invaluable."
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Ready to Dominate Amazon UAE?</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Join EMPOWER’s Amazon UAE Mastery Bootcamp and start your e-commerce journey today.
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

export default AmazonUae;