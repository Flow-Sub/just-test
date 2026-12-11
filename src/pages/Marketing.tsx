import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Calendar, 
  LineChart, 
  TrendingUp, 
  Megaphone, 
  FileText, 
  ShoppingCart, 
  BarChart, 
  Zap, 
  Globe, 
  Video 
} from "lucide-react";
import { Link } from "react-router-dom";

const marketingPrograms = [
  {
    id: "seo-training",
    title: "Complete SEO Training",
    date: "April 07, 2025",
    description: "Become an SEO expert to rank your website on Google and increase organic traffic to boost sales.",
    shortDescription: "Rank on Google, boost sales.",
    icon: TrendingUp,
    slug: "complete-seo-training",
  },
  {
    id: "google-ads",
    title: "Google Ads Advanced Boot Camp",
    date: "April 16, 2025",
    description: "Master Google Adwords, PPC techniques, and strategies with a hands-on approach.",
    shortDescription: "Master PPC with hands-on learning.",
    icon: LineChart,
    slug: "google-ads-bootcamp",
  },
  {
    id: "digital-marketing-ai",
    title: "Digital Marketing Boot Camp Using AI",
    date: "May 09, 2025",
    description: "Become an ads management expert and learn to manage ads on Facebook, Manychat, and other platforms.",
    shortDescription: "Manage ads like a pro.",
    icon: Calendar,
    slug: "digital-marketing-ai",
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing Mastery",
    date: "April 20, 2025",
    description: "Learn how to create compelling social media strategies across Facebook, Instagram, LinkedIn, and Twitter to grow your brand presence.",
    shortDescription: "Build your brand on social media.",
    icon: Megaphone,
    slug: "social-media-marketing",
  },
  {
    id: "content-marketing",
    title: "Content Marketing Strategy",
    date: "April 25, 2025",
    description: "Develop high-impact content strategies that engage audiences and convert visitors into loyal customers.",
    shortDescription: "Create content that converts.",
    icon: FileText,
    slug: "content-marketing",
  },
  {
    id: "ecommerce-marketing",
    title: "E-Commerce Marketing Mastery",
    date: "April 28, 2025",
    description: "Learn advanced marketing techniques to promote and scale your online store on platforms like Amazon, Shopify, and Etsy.",
    shortDescription: "Grow your eCommerce business.",
    icon: ShoppingCart,
    slug: "ecommerce-marketing",
  },
  {
    id: "analytics-bootcamp",
    title: "Marketing Analytics Bootcamp",
    date: "May 01, 2025",
    description: "Master Google Analytics, data tracking, and performance metrics to optimize your marketing campaigns.",
    shortDescription: "Analyze and optimize campaigns.",
    icon: BarChart,
    slug: "analytics-bootcamp",
  },
  {
    id: "email-marketing",
    title: "Email Marketing with Automation",
    date: "May 03, 2025",
    description: "Design effective email campaigns with automation tools to nurture leads and drive conversions.",
    shortDescription: "Automate your email success.",
    icon: Zap,
    slug: "email-marketing",
  },
  {
    id: "global-seo",
    title: "Global SEO Strategies",
    date: "May 07, 2025",
    description: "Expand your reach with international SEO tactics to rank in multiple markets and languages.",
    shortDescription: "Go global with SEO.",
    icon: Globe,
    slug: "global-seo",
  },
  {
    id: "video-marketing",
    title: "Video Marketing Bootcamp",
    date: "May 12, 2025",
    description: "Create engaging video content for platforms like YouTube and TikTok to boost brand visibility and sales.",
    shortDescription: "Master video for marketing.",
    icon: Video,
    slug: "video-marketing",
  },
];

const Marketing = () => {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <main>
        {/* Hero Section with Checkerboard Background */}
        <div
          className="relative py-20 bg-[length:20px_20px] bg-[linear-gradient(to_right,_#ff000033_1px,_transparent_1px),linear-gradient(to_bottom,_#ff000033_1px,_transparent_1px),linear-gradient(to_right,_#00ff0033_1px,_transparent_1px),linear-gradient(to_bottom,_#00ff0033_1px,_transparent_1px)]"
          style={{
            backgroundColor: "#f9fafb", // Light base color
          }}
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-empower-red/50 to-empower-green/50"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
              <span className="gradient-text">Marketing Programs</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Master digital marketing strategies to grow your business online
            </p>
            <Button className="btn-cta text-lg px-8 py-3" asChild>
              <Link to="/apply">Get Started Now</Link>
            </Button>
          </div>
        </div>

        {/* Programs Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white/90 backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {marketingPrograms.map((program) => (
              <Card
                key={program.id}
                className="overflow-hidden border-0 shadow-lg glass-card card-hover"
              >
                <CardHeader className="bg-gradient-to-r from-empower-red to-empower-green p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center">
                      <program.icon className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-white/90 text-sm font-semibold bg-white/10 px-2 py-1 rounded">
                      Starts: {program.date}
                    </p>
                  </div>
                  <CardTitle className="text-white text-xl md:text-2xl">{program.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4">{program.description}</p>
                  <div className="mt-6 flex justify-between items-center flex-wrap gap-4">
                    <Link to={`/marketing/${program.slug}`}>
                      <Button variant="outline" className="text-empower-red border-empower-red hover:bg-empower-red/10">
                        Learn More
                      </Button>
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
      </main>
      <Footer />
    </div>
  );
};

export default Marketing;