import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Search, ShoppingBag, Globe, Building, Smartphone, Laptop, BarChart, Megaphone, Camera, FileText, Code, Paintbrush, Server, Truck, Briefcase, ShieldCheck, Palette, ImageIcon, FilePen, Zap, FileImage, Users, DollarSign, Layout } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  { 
    id: "amazon-tools", 
    title: "Amazon Tools", 
    icon: ShoppingBag, 
    description: "Access essential tools to streamline your Amazon business operations.",
    details: "Utilize software for inventory management, keyword research, and sales analytics to boost efficiency."
  },
  { 
    id: "sample-consolidation-china", 
    title: "Sample Consolidation China", 
    icon: Truck, 
    description: "Efficiently consolidate and ship product samples from China.",
    details: "Coordinate with multiple suppliers to reduce shipping costs and ensure timely delivery."
  },
  { 
    id: "usa-llc-formation", 
    title: "USA LLC Formation", 
    icon: Building, 
    description: "Set up your LLC in the USA for legal and tax benefits.",
    details: "Includes filing paperwork and obtaining an EIN for seamless business operations."
  },
  { 
    id: "uk-ltd-formation", 
    title: "UK LTD Formation", 
    icon: Building, 
    description: "Establish a limited company in the UK with ease.",
    details: "Guidance on company registration and compliance with UK regulations."
  },
  { 
    id: "amazon-walmart-account-creation", 
    title: "Amazon / Walmart Account Creation", 
    icon: ShoppingBag, 
    description: "Create and set up your Amazon or Walmart seller accounts.",
    details: "Ensure proper account verification and configuration for immediate selling."
  },
  { 
    id: "tiktok-shop-services", 
    title: "TikTok Shop Services", 
    icon: Smartphone, 
    description: "Launch and manage your store on TikTok Shop.",
    details: "Optimize product listings and leverage TikTok’s algorithm for maximum reach."
  },
  { 
    id: "shopify-services", 
    title: "Shopify Services", 
    icon: ShoppingBag, 
    description: "Build and optimize your Shopify store for success.",
    details: "Custom theme design and app integration to enhance user experience."
  },
  { 
    id: "ecommerce-development", 
    title: "Ecommerce Development", 
    icon: Globe, 
    description: "Develop a custom e-commerce platform tailored to your needs.",
    details: "Scalable solutions with payment gateways and inventory systems."
  },
  { 
    id: "digital-marketing-seo", 
    title: "Digital Marketing and SEO", 
    icon: Megaphone, 
    description: "Boost your online presence with SEO and digital marketing.",
    details: "Targeted campaigns and on-page optimization to improve search rankings."
  },
  { 
    id: "social-media-management", 
    title: "Social Media Management", 
    icon: Users, 
    description: "Manage and grow your social media presence effectively.",
    details: "Content creation and scheduling for platforms like Instagram and Facebook."
  },
  { 
    id: "airbnb-account-management", 
    title: "Airbnb Account Management", 
    icon: Briefcase, 
    description: "Optimize and manage your Airbnb listings for better bookings.",
    details: "Pricing strategies and guest communication to maximize occupancy."
  },
  { 
    id: "website-development", 
    title: "Website Development", 
    icon: Code, 
    description: "Create a responsive, user-friendly website for your business.",
    details: "Modern frameworks and SEO-ready design for optimal performance."
  },
  { 
    id: "product-research", 
    title: "Product Research", 
    icon: BarChart, 
    description: "Find profitable products to sell online with in-depth research.",
    details: "Market analysis and competitor insights to identify high-demand items."
  },
  { 
    id: "us-uk-tax-filings", 
    title: "US/UK Tax Filings", 
    icon: FileText, 
    description: "Handle your US and UK tax filings with expert support.",
    details: "Accurate preparation and submission to ensure compliance."
  },
  { 
    id: "seller-permit", 
    title: "Seller Permit", 
    icon: FileText, 
    description: "Obtain a seller permit to legally operate your business.",
    details: "Assistance with state-specific requirements and documentation."
  },
  { 
    id: "resale-certificate", 
    title: "Resale Certificate", 
    icon: FileText, 
    description: "Get a resale certificate for tax-exempt purchases.",
    details: "Streamlined application process for wholesale buying."
  },
  { 
    id: "fba-wholesale-services", 
    title: "FBA Wholesale Services", 
    icon: ShoppingBag, 
    description: "Scale your Amazon FBA business with wholesale sourcing.",
    details: "Supplier negotiations and inventory planning for profitability."
  },
  { 
    id: "logo-designing", 
    title: "Logo Designing", 
    icon: Palette, 
    description: "Design a professional logo that reflects your brand identity.",
    details: "Multiple design concepts and revisions for a perfect fit."
  },
  { 
    id: "amazon-seller-account-access", 
    title: "Amazon Seller Account Access", 
    icon: ShoppingBag, 
    description: "Gain secure access to manage your Amazon seller account.",
    details: "Setup and security measures to protect your account."
  },
  { 
    id: "australia-company-formation", 
    title: "Australia Company Formation", 
    icon: Building, 
    description: "Form a company in Australia with streamlined processes.",
    details: "ASIC registration and compliance support included."
  },
  { 
    id: "canada-company-formation", 
    title: "Canada Company Formation", 
    icon: Building, 
    description: "Set up your business in Canada with expert guidance.",
    details: "Incorporate federally or provincially based on your needs."
  },
  { 
    id: "canada-trademark-registration", 
    title: "Canada Trademark Registration", 
    icon: ShieldCheck, 
    description: "Register your trademark in Canada to protect your brand.",
    details: "Comprehensive search and filing with CIPO."
  },
  { 
    id: "bookkeeping-service", 
    title: "Bookkeeping Service", 
    icon: FileText, 
    description: "Keep your finances organized with professional bookkeeping.",
    details: "Monthly reconciliations and financial reports provided."
  },
  { 
    id: "vps-service", 
    title: "VPS Service", 
    icon: Server, 
    description: "Access reliable virtual private server solutions for your business.",
    details: "High-performance servers with 24/7 support."
  },
  { 
    id: "mobile-app-development", 
    title: "Mobile App Development", 
    icon: Smartphone, 
    description: "Develop a custom mobile app for iOS or Android.",
    details: "Cross-platform compatibility and user-centric design."
  },
  { 
    id: "3pl-services", 
    title: "3 PL Services", 
    icon: Truck, 
    description: "Outsource logistics with third-party logistics services.",
    details: "Warehousing, fulfillment, and shipping solutions."
  },
  { 
    id: "private-label-services", 
    title: "Private Label Services", 
    icon: ShoppingBag, 
    description: "Launch your own private label brand on e-commerce platforms.",
    details: "Product sourcing and branding strategy included."
  },
  { 
    id: "qa-testing", 
    title: "Q/A Testing", 
    icon: ShieldCheck, 
    description: "Ensure quality with comprehensive QA testing for your products.",
    details: "Functional and usability testing for flawless performance."
  },
  { 
    id: "gated-ungated-product-approvals", 
    title: "Gated and Ungated Product Approvals", 
    icon: ShieldCheck, 
    description: "Get approvals for gated and ungated products on Amazon.",
    details: "Navigate Amazon’s requirements for restricted categories."
  },
  { 
    id: "uk-vat-registration", 
    title: "UK VAT Registration", 
    icon: FileText, 
    description: "Register for VAT in the UK to comply with tax regulations.",
    details: "HMRC registration and ongoing compliance support."
  },
  { 
    id: "custom-software-development", 
    title: "Custom Software Development", 
    icon: Code, 
    description: "Build tailored software solutions for your business needs.",
    details: "Agile development with regular progress updates."
  },
  { 
    id: "amazon-brand-registry", 
    title: "Amazon Brand Registry", 
    icon: ShoppingBag, 
    description: "Protect your brand with Amazon Brand Registry enrollment.",
    details: "Enhanced brand content and counterfeit protection."
  },
  { 
    id: "patent-check-registration", 
    title: "Patent Check / Registration", 
    icon: ShieldCheck, 
    description: "Check and register patents to safeguard your innovations.",
    details: "Patent search and filing with USPTO or other offices."
  },
  { 
    id: "ui-ux-design", 
    title: "UI / UX Design", 
    icon: Paintbrush, 
    description: "Create intuitive and engaging UI/UX designs for your apps.",
    details: "User testing and wireframes for optimal usability."
  },
  { 
    id: "amazon-store-designing", 
    title: "Amazon Store Designing", 
    icon: ShoppingBag, 
    description: "Design an attractive Amazon store to boost your sales.",
    details: "Custom storefronts and A+ content for brand storytelling."
  },
  { 
    id: "domain-registration", 
    title: "Domain Registration", 
    icon: Globe, 
    description: "Register a domain name for your online presence.",
    details: "Secure and affordable domain options with renewals."
  },
  { 
    id: "images-optimization", 
    title: "Images Optimization", 
    icon: ImageIcon, 
    description: "Optimize product images for better e-commerce performance.",
    details: "High-quality edits for faster load times and conversions."
  },
  { 
    id: "inventory-inspections", 
    title: "Inventory Inspections", 
    icon: Truck, 
    description: "Inspect your inventory to ensure quality and compliance.",
    details: "Pre-shipment checks to meet marketplace standards."
  },
  { 
    id: "listing-copy-writers", 
    title: "Listing Copy Writers", 
    icon: FilePen, 
    description: "Craft compelling product listings with expert copywriting.",
    details: "SEO-optimized titles and descriptions for higher rankings."
  },
  { 
    id: "listing-optimization", 
    title: "Listing Optimization", 
    icon: Zap, 
    description: "Optimize your product listings for higher visibility and sales.",
    details: "Keyword research and enhanced content for conversions."
  },
  { 
    id: "ppc-product-launch", 
    title: "PPC and Product Launch", 
    icon: Megaphone, 
    description: "Launch products with effective PPC campaigns.",
    details: "Targeted ads and budget management for maximum ROI."
  },
  { 
    id: "product-photography", 
    title: "Product Photography", 
    icon: Camera, 
    description: "Capture professional product photos for your online store.",
    details: "Studio-quality images with lifestyle and infographic options."
  },
  { 
    id: "supplier-hunting", 
    title: "Supplier Hunting", 
    icon: Users, 
    description: "Find reliable suppliers to source products for your business.",
    details: "Vetted suppliers with competitive pricing and quality."
  },
  { 
    id: "trademark-checking-registration", 
    title: "Trademark Checking and Registration", 
    icon: ShieldCheck, 
    description: "Check and register trademarks to protect your brand.",
    details: "Global trademark search and filing services."
  },
  { 
    id: "virtual-bank-accounts", 
    title: "Virtual Bank Accounts", 
    icon: DollarSign, 
    description: "Set up virtual bank accounts for seamless transactions.",
    details: "Multi-currency accounts for international payments."
  },
  { 
    id: "ebc-a-plus-content", 
    title: "EBC / A+ Content", 
    icon: Layout, 
    description: "Enhance your Amazon listings with EBC and A+ content.",
    details: "Rich media and storytelling to improve customer engagement."
  },
  { 
    id: "content-creation-copywriting", 
    title: "Content Creation and Copywriting", 
    icon: FilePen, 
    description: "Create engaging content and copy for your brand.",
    details: "Blog posts, social media, and email campaigns tailored to your audience."
  },
  { 
    id: "uk-us-business-address", 
    title: "UK/US Business Address", 
    icon: Building, 
    description: "Get a professional business address in the UK or US.",
    details: "Virtual office solutions with mail forwarding services."
  },
];

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <div className="relative py-16 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fade-in">
              <span className="gradient-text bg-gradient-to-r from-empower-red to-empower-green bg-clip-text text-transparent">
                Professional Services
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-6 animate-fade-in-up">
              Expert solutions to accelerate your business growth
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-empower-red to-empower-green mx-auto mt-6 rounded-full animate-fade-in"></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">How We Can Help</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our team of experts can help you implement the strategies you've learned 
              or handle critical aspects of your business while you focus on growth.
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-empower-red to-empower-green mx-auto mt-6 rounded-full"></div>
            <div className="mt-6 flex justify-center">
              <div className="relative w-full max-w-md">
                <input
                  type="text"
                  placeholder="Search services..."
                  className="w-full py-3 pl-10 pr-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-empower-red"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all hover:transform hover:scale-105 duration-300 bg-gradient-to-br from-white to-gray-50">
                <CardHeader className="p-6 border-b border-gray-100">
                  <div className="bg-gradient-to-r from-empower-red to-empower-green w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-md">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-800">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 bg-white">
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex gap-4">
                    <Button 
                      variant="outline" 
                      className="flex-1 text-empower-red border-empower-red hover:bg-empower-red/10"
                      onClick={() => handleViewDetails(service)}
                    >
                      View Details
                    </Button>
                    <Button asChild className="flex-1 btn-cta shadow-md">
                      <a href="https://cal.com/empowerx-pycdqd/15min">Hire Us Now</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 bg-gray-100 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Disclaimer:</h3>
            <p className="text-gray-600 mb-2">
              Please read the following clauses before proceeding with businesses listed here:
            </p>
            <ul className="list-disc pl-5 text-gray-600 space-y-2">
              <li>Enablers Services Directory is listing service providers only. Once in agreement with the company, clients are solely responsible for their proceedings.</li>
              <li>Enablers Services Directory is working for marketing purposes only, promoting the businesses listed on our platform.</li>
              <li>All businesses listed here are registered users. Enablers Services Directory is only responsible for listing and promoting such brands.</li>
              <li>Enablers Services Directory will feature reviews posted by users on each brand. Please refer to our guidelines for posting reviews.</li>
            </ul>
          </div>
        </div>
        
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4 text-gray-800">Need a Custom Solution?</h2>
                <p className="text-gray-600 max-w-3xl mx-auto">
                  Our team can create tailored service packages to meet your specific business needs.
                </p>
                <div className="h-1 w-24 bg-gradient-to-r from-empower-red to-empower-green mx-auto mt-6 rounded-full"></div>
              </div>
              
              <div className="flex justify-center">
                <a href="https://cal.com/empowerx-pycdqd/15min">
                  <Button size="lg" className="btn-cta shadow-lg py-6 px-8 text-lg">Schedule a Consultation</Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Modal for Service Details */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <div className="flex items-center gap-3">
              {selectedService && (
                <div className="bg-gradient-to-r from-empower-red to-empower-green w-10 h-10 rounded-full flex items-center justify-center">
                  <selectedService.icon className="h-5 w-5 text-white" />
                </div>
              )}
              <DialogTitle>{selectedService?.title}</DialogTitle>
            </div>
          </DialogHeader>
          <DialogDescription className="space-y-2">
            <p>{selectedService?.description}</p>
            <p className="text-gray-700 font-medium">{selectedService?.details}</p>
          </DialogDescription>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsModalOpen(false)}
              className="w-full"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Services;