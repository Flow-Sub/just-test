import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ShoppingCart, 
  BookOpen, 
  TrendingUp, 
  Award, 
  Monitor,
  Package,
  Globe,
  Zap,
  BarChart, 
  Video,
  LineChart,
  Megaphone,
  FileText,
  Building,
  Smartphone,
  Camera,
  ShieldCheck,
  Palette,
  ImageIcon,
  FilePen,
  Users,
  DollarSign,
  Layout
} from "lucide-react";
import { Link } from "react-router-dom";

// Combined list of e-commerce programs and marketing services
const allProgramsAndServices = [
  // E-commerce programs
  {
    id: "amazon-usa-uk",
    type: "program",
    title: "Amazon USA/UK Mastery Bootcamp",
    date: "April 05, 2025",
    description: "Want to sell in the USA and UK? Learn Amazon USA/UK selling and create your brand in an active market.",
    icon: ShoppingCart,
    slug: "amazon-usa-uk",
    bgImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "amazon-fba",
    type: "program",
    title: "Amazon FBA Wholesale",
    date: "April 12, 2025",
    description: "Learn Amazon wholesale with Fulfillment by Amazon (FBA) focusing on core concepts for a successful store.",
    icon: TrendingUp,
    slug: "amazon-fba",
    bgImage: "https://emplicit.co/wp-content/uploads/2021/05/amazon-wholesale-how-it-works-in-2022.png",
  },
  {
    id: "tiktok-shop",
    type: "program",
    title: "TikTok Shop Selling",
    date: "April 18, 2025",
    description: "Engaging videos, easy setup, trendy items, and optimized listings for success.",
    icon: Monitor,
    slug: "tiktok-shop",
    bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHOK_pEbh9xXMCdIkTFNUqINbSK4rq8H_rfg&s",
  },
  {
    id: "kindle",
    type: "program",
    title: "Amazon Kindle Publishing Mastery",
    date: "April 15, 2025",
    description: "Become a self-publisher on the world's largest book reading platform.",
    icon: BookOpen,
    slug: "kindle-publishing",
    bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXpYQFBLVVCTpBpwm0H9lJkQKVIURpcuNCcA&s",
  },
  {
    id: "coaching",
    type: "program",
    title: "1:1 Coaching Program",
    date: "Flexible",
    description: "Get personalized coaching from expert mentors who've launched eCommerce stores.",
    icon: Award,
    slug: "coaching",
    bgImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "shopify-dropshipping",
    type: "program",
    title: "Shopify Dropshipping Mastery",
    date: "April 20, 2025",
    description: "Build a profitable dropshipping business on Shopify with zero inventory management.",
    icon: Package,
    slug: "shopify-dropshipping",
    bgImage: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "global-ecommerce",
    type: "program",
    title: "Global E-Commerce Expansion",
    date: "April 22, 2025",
    description: "Learn strategies to take your online store international and tap into new markets.",
    icon: Globe,
    slug: "global-ecommerce",
    bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR91oGaCeyS-Fj6S18o00ZnyjvxXuVjdXIyxnC1KQ1gYjc_ppzYGw&s=10&ec=72940544",
  },
  {
    id: "analytics-ecommerce",
    type: "program",
    title: "E-Commerce Analytics Bootcamp",
    date: "April 28, 2025",
    description: "Use data analytics to optimize your store performance and increase profits.",
    icon: BarChart,
    slug: "ecommerce-analytics",
    bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUHpZJ-HbGxDbuPyw2F0ylN9jvIssJNbJubuyMj3JVvqOZiNpYPg&s=10&ec=72940544",
  },
  {
    id: "video-ads-ecommerce",
    type: "program",
    title: "Video Ads for E-Commerce",
    date: "May 01, 2025",
    description: "Create compelling video ads to drive traffic and sales to your online store.",
    icon: Video,
    slug: "video-ads-ecommerce",
    bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxvZoQxRqjvmnN1tLhEjW2AygL98YjE6jRfT1oGoIOPIX_GAxKyQ&s=10&ec=72940544",
  },
  {
    id: "ecommerce-marketing",
    type: "program",
    title: "E-Commerce Marketing Mastery",
    date: "April 28, 2025",
    description: "Learn advanced marketing techniques to promote and scale your online store on platforms like Amazon, Shopify, and Etsy.",
    icon: ShoppingCart,
    slug: "ecommerce-marketing",
    bgImage: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1920&auto=format&fit=crop",
  },
  // Marketing services
  { 
    id: "amazon-tools", 
    type: "service", 
    title: "Amazon Tools", 
    icon: ShoppingCart, 
    description: "Access essential tools to streamline your Amazon business operations.", 
    bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9jJECDnnyW1gnjBNwReeG-Px0Cdke2Cmesc2ssI-3mT7pB-eJSw&s=10&ec=72940544" 
  },
  { 
    id: "usa-llc-formation", 
    type: "service", 
    title: "USA LLC Formation", 
    icon: Building, 
    description: "Set up your LLC in the USA for legal and tax benefits.", 
    bgImage: "https://images.unsplash.com/photo-1560523159-4a9692d222ef?q=80&w=1920&auto=format&fit=crop" 
  },
  { 
    id: "uk-ltd-formation", 
    type: "service", 
    title: "UK LTD Formation", 
    icon: Building, 
    description: "Establish a limited company in the UK with ease.", 
    bgImage: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1920&auto=format&fit=crop" 
  },
  { 
    id: "amazon-walmart-account-creation", 
    type: "service", 
    title: "Amazon / Walmart Account Creation", 
    icon: ShoppingCart, 
    description: "Create and set up your Amazon or Walmart seller accounts.", 
    bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeOHmVzMYrhA2gDTnzf4JmMCFW2Fiz1Pg4n9fKv-ZN5Bir-BFnyQ&s=10&ec=72940544" 
  },
  { 
    id: "digital-marketing-seo", 
    type: "service", 
    title: "Digital Marketing and SEO", 
    icon: Megaphone, 
    description: "Boost your online presence with SEO and digital marketing.", 
    bgImage: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1920&auto=format&fit=crop" 
  },
];

const Ecommerce = () => {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <main>
        {/* E-Commerce Solutions Section */}
        <div className="relative py-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between">
            {/* Text Section */}
            <div className="lg:w-1/2 text-center lg:text-left mb-8 lg:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                <span className="gradient-text bg-gradient-to-r from-empower-red to-empower-green bg-clip-text text-transparent">
                  E-Commerce & Marketing Solutions
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-md mx-auto lg:mx-0 mb-6">
                Unlock your online business potential with our expert-led training programs and tailored services.
              </p>
              <Button 
                className="btn-cta text-lg px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all bg-empower-green hover:bg-empower-green/90" 
                asChild
              >
                <Link to="/apply">Start Your Journey</Link>
              </Button>
            </div>
            {/* Image Section */}
            <div className="lg:w-1/2 relative">
              <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden shadow-xl">
                <img
                  src="https://punjani-inc.com/wp-content/uploads/2021/07/blog-image-essentials-for-ecom-768x503.png"
                  alt="E-commerce shopping illustration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-empower-red/20 to-empower-green/20"></div>
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-empower-green/10 rounded-full blur-2xl"></div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-empower-red/10 rounded-full blur-2xl"></div>
            </div>
          </div>
          {/* Wave Separator */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
            <svg
              className="relative block w-full h-16"
              viewBox="0 0 1440 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 50C240 0 480 100 720 50C960 0 1200 100 1440 50V100H0V50Z"
                fill="#f9fafb"
              />
            </svg>
          </div>
        </div>

        {/* Combined Programs and Services Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white/90 backdrop-blur-sm">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Programs
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive training and solutions for your e-commerce and marketing needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProgramsAndServices.map((item) => (
              <Card 
                key={item.id} 
                className="overflow-hidden border-0 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
              >
                <div 
                  className="p-6 bg-cover bg-center relative flex items-center justify-center h-32"
                  style={{
                    backgroundImage: `url('${item.bgImage}')`,
                  }}
                >
                  {/* Shadow Overlay with Reduced Blur */}
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
                  
                  {/* Centered Icon */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div className="bg-white/20 w-14 h-14 rounded-full flex items-center justify-center">
                      <item.icon className="h-7 w-7 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 text-center bg-white">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{item.title}</h3>
                  <p className="mb-2 text-gray-600">{item.description}</p>
                  {item.type === "program" && (
                    <p className="text-gray-500 text-sm font-semibold mb-4">
                      Starts: {item.date}
                    </p>
                  )}
                  <div className="mt-6 flex justify-between items-center flex-wrap gap-4">
                    <Link to={item.type === "program" ? `/marketing/${item.slug}` : "#"}>
                      <Button 
                        variant="outline" 
                        className="text-empower-red border-empower-red hover:bg-empower-red/10 transition-colors"
                      >
                        Learn More
                      </Button>
                    </Link>
                    <Link to={item.type === "program" ? "/apply" : "#"}>
                      <Button className="btn-cta bg-empower-green hover:bg-empower-green/90 transition-colors">
                        {item.type === "program" ? "Apply Now" : "Get Started"}
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Ecommerce;