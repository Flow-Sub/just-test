import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ShieldCheck, Globe, Database, BarChart3 } from "lucide-react";

const services = [
  {
    title: "SEO Consultation",
    description: "Expert analysis and optimization to improve your website's search engine ranking.",
    icon: Globe,
    startDate: "April 29, 2025",
  },
  {
    title: "Amazon Store Setup",
    description: "Professional setup and optimization of your Amazon seller account and product listings.",
    icon: ShieldCheck,
    startDate: "April 29, 2025",
  },
  {
    title: "Digital Marketing Management",
    description: "Comprehensive management of your digital marketing campaigns across platforms.",
    icon: BarChart3,
    startDate: "April 29, 2025",
  },
  {
    title: "E-Commerce Strategy Consultation",
    description: "Strategic guidance to optimize your e-commerce business for growth and profitability.",
    icon: Database,
    startDate: "April 29, 2025",
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="section-eyebrow mb-4">EXPERTISE FOR YOUR NEXT STAGE</p><h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            <span className="text-slate-900">
              Professional Services
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto animate-fade-in-up">
            Take your business to the next level with our professional expertise
          </p>
          <div className="h-1 w-12 bg-emerald-500 mx-auto mt-6 rounded-full animate-fade-in"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="relative flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="flex flex-col items-center pt-6 pb-4">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center mb-4 group-hover:bg-empower-green/10 transition-colors">
                  <service.icon className="h-8 w-8 text-empower-red group-hover:text-empower-green" />
                </div>
                <CardTitle className="text-xl font-extrabold text-gray-900 text-center">{service.title}</CardTitle>
                <CardDescription className="text-sm text-gray-500 mt-1">
                  Business support & consultation
                </CardDescription>
              </CardHeader>
              <CardContent className="px-6 py-4 text-center">
                <p className="text-gray-600 text-base leading-relaxed">{service.description}</p>
              </CardContent>
              <CardFooter className="px-6 pb-6 mt-auto">
                <a href="https://cal.com/empowerx-pycdqd/15min" className="w-full">
                  <Button 
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 text-lg rounded-lg transition-all"
                  >
                    Let?s Talk
                  </Button>
                </a>
              </CardFooter>
              {/* Glowing Border on Hover */}
              <div className="absolute inset-0 border-4 border-transparent group-hover:border-empower-green/30 rounded-2xl transition-all duration-300 pointer-events-none" />
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link to="/services">
            <Button 
              variant="outline" 
              className="border-2 border-empower-red text-empower-red hover:bg-empower-red hover:text-white transition-colors px-6 py-2 text-lg font-semibold rounded-lg"
            >
              View All Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;