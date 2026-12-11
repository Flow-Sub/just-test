import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  Code, 
  Gamepad2, 
  Brain, 
  Globe, 
  Video, 
  FileText, 
  Languages, 
  Laptop, 
  Briefcase, 
  Megaphone 
} from "lucide-react";

const programs = [
  {
    id: "scratch-coding",
    title: "Basic Coding Scratch Level",
    description: "Learn to code with Scratch, creating fun animations and games in a colorful, drag-and-drop environment.",
    icon: Code,
    bgColor: "bg-blue-100",
    borderColor: "border-blue-300",
    hoverColor: "hover:bg-blue-200",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR77Q1QYSN6mtuBARJsTT9UcdE7wchN6r6j1iY2MWzia9L0payRhg&s=10&ec=72940544"
  },
  {
    id: "game-development",
    title: "Game Development",
    description: "Design and build your own video games using kid-friendly tools and unleash your creativity.",
    icon: Gamepad2,
    bgColor: "bg-green-100",
    borderColor: "border-green-300",
    hoverColor: "hover:bg-green-200",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-KYrG0F_Dy3SGIunorLvxzNkVaxJIu5V4BWeH3n9ZbNj1X_3ssQ&s=10&ec=72940544"
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence (AI)",
    description: "Explore the world of AI and create smart projects like chatbots and virtual assistants.",
    icon: Brain,
    bgColor: "bg-purple-100",
    borderColor: "border-purple-300",
    hoverColor: "hover:bg-purple-200",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1920&auto=format&fit=crop"
  },
  {
    id: "web-design",
    title: "Web Designing & Development",
    description: "Build cool websites with HTML, CSS, and JavaScript, and share them with the world!",
    icon: Globe,
    bgColor: "bg-pink-100",
    borderColor: "border-pink-300",
    hoverColor: "hover:bg-pink-200",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1920&auto=format&fit=crop"
  },
  {
    id: "capcut-editing",
    title: "CapCut Video Editing",
    description: "Create awesome videos with CapCut, adding effects, music, and transitions like a pro.",
    icon: Video,
    bgColor: "bg-yellow-100",
    borderColor: "border-yellow-300",
    hoverColor: "hover:bg-yellow-200",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaMo2nHET3wHEgIXhS0ywlAtyMN38BVfO3qrCWBye8PdLkCOkaRg&s=10&ec=72940544"
  },
  {
    id: "ms-office",
    title: "MS Office for Kids",
    description: "Master Word, Excel, and PowerPoint to create projects and presentations with ease.",
    icon: FileText,
    bgColor: "bg-red-100",
    borderColor: "border-red-300",
    hoverColor: "hover:bg-red-200",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMbVHjufnClnKMTqlj46c0HGVLLpLNcnUJ-44G-a9b-fnHBizVyw&s=10&ec=72940544"
  },
  {
    id: "english-language",
    title: "English Language",
    description: "Improve your English skills through fun activities, stories, and conversations.",
    icon: Languages,
    bgColor: "bg-teal-100",
    borderColor: "border-teal-300",
    hoverColor: "hover:bg-teal-200",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz2anm-744ZF3Seqjln6DUCNIdYvLhphduLDqO70kDbay1NqglhQ&s=10&ec=72940544"
  },
  {
    id: "computer-it",
    title: "Computer Information Technology",
    description: "Learn the basics of computers, internet safety, and tech skills for the future.",
    icon: Laptop,
    bgColor: "bg-orange-100",
    borderColor: "border-orange-300",
    hoverColor: "hover:bg-orange-200",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1920&auto=format&fit=crop"
  },
  {
    id: "young-entrepreneurship",
    title: "Young Entrepreneurship Program",
    description: "Discover how to start your own mini-business with creative ideas and teamwork.",
    icon: Briefcase,
    bgColor: "bg-indigo-100",
    borderColor: "border-indigo-300",
    hoverColor: "hover:bg-indigo-200",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWtvFKTMPBUXe2QHS-6EqhfGW0sgPPSFuohm0sC6Z-IMMPOSwGJg&s=10&ec=72940544"
  },
  {
    id: "business-communication",
    title: "Business Communication Course",
    description: "Develop confidence in speaking, writing, and presenting your ideas effectively.",
    icon: Megaphone,
    bgColor: "bg-lime-100",
    borderColor: "border-lime-300",
    hoverColor: "hover:bg-lime-200",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1920&auto=format&fit=crop"
  }
];

const KidsClub = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-yellow-50 to-pink-50">
      <Navbar />
      <main>
        {/* Hero Section */}
        <div className="relative py-16 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-pink-600">
                Empower's Kids Club
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              Unlock your child's potential with fun, future-ready skills in coding, creativity, and more!
            </p>
            <Button
              asChild
              className="btn-cta text-lg px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600 text-white"
            >
              <Link to="/apply">Join the Fun!</Link>
            </Button>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-blue-200 rounded-full opacity-30 blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-pink-200 rounded-full opacity-30 blur-3xl animate-pulse"></div>
        </div>

        {/* Why Choose Us Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8">
            Why Choose Empower's for Kids?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Engaging & interactive learning environment",
              "Hands-on activities and real-world applications",
              "Taught by experienced professionals",
              "Flexible online and in-person classes",
              "Future-proof skills for academic and career success"
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center p-4 bg-white/80 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-gradient-to-r from-blue-400 to-pink-400 p-3 rounded-full mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Programs Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Our Exciting Programs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <Card
                key={program.id}
                className={`overflow-hidden ${program.bgColor} ${program.borderColor} border-2 rounded-2xl shadow-xl hover:${program.hoverColor} transition-all duration-300 transform hover:scale-105 hover:shadow-2xl`}
              >
                <CardHeader
                  className="p-0 bg-cover bg-center relative h-48"
                  style={{
                    backgroundImage: `url('${program.image}')`,
                  }}
                >
                  {/* No overlay, just the image */}
                </CardHeader>
                <CardContent className="p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-gray-600 mb-4 text-center">{program.description}</p>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-center mb-4">
                      <div className="bg-gradient-to-r from-blue-500 to-pink-500 w-12 h-12 rounded-full flex items-center justify-center shadow-md">
                        <program.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-gray-900 text-xl text-center font-bold mb-4">{program.title}</CardTitle>
                    <div className="flex justify-center">
                      <Link to="/apply">
                        <Button
                          className="btn-cta bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600 text-white font-semibold py-2 px-6 rounded-full shadow-md hover:shadow-lg transition-all"
                        >
                          Apply Now
                        </Button>
                      </Link>
                    </div>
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

export default KidsClub;