import { useState } from "react";
import axios from "axios";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/components/ui/use-toast";

const programs = {
  Certifications: {
    Technical: [
      "Web Development",
      "Python Programming",
      "Graphic Design",
      "App Development",
    ],
    Other: ["E-Commerce"],
  },
  ECommerce: [
    "Complete SEO Training",
    "Google Ads Boot Camp",
    "Amazon UAE Mastery",
    "Amazon FBA Wholesale",
    "TikTok Shop Selling",
    "Social Media Marketing Essentials",
    "Shopify Store Setup",
    "Email Marketing Mastery",
    "Content Marketing Strategy",
    "Affiliate Marketing Bootcamp",
    "Amazon PPC Advertising",
    "E-Commerce Analytics",
    "Instagram Marketing Pro",
    "Facebook Ads Intensive",
    "Dropshipping Fundamentals",
    "WooCommerce Development",
    "Google Analytics for E-Commerce",
    "Conversion Rate Optimization",
    "Amazon Product Listing Optimization",
    "E-Commerce SEO Advanced",
    "YouTube Marketing for Business",
    "LinkedIn Advertising Basics",
    "Pinterest Marketing Strategies",
    "Twitter Ads for E-Commerce",
    "Snapchat Marketing Crash Course",
    "E-Commerce Customer Retention",
    "Amazon Seller Central Mastery",
    "Shopify Dropshipping Pro",
    "E-Commerce Branding",
    "Mobile Commerce Strategies",
    "E-Commerce Payment Gateways",
    "Amazon FBA Private Label",
    "Cross-Border E-Commerce",
    "E-Commerce Supply Chain Management",
    "Influencer Marketing for E-Commerce",
    "Amazon Reviews Strategy",
    "E-Commerce UX Design",
    "Google Shopping Ads",
    "E-Commerce Legal Compliance",
    "Amazon Brand Registry",
    "E-Commerce Inventory Management",
    "TikTok Ads Advanced",
    "E-Commerce Marketplace Expansion",
    "Amazon FBA Logistics",
    "E-Commerce Customer Service Excellence",
    "Dynamic Pricing Strategies",
    "E-Commerce Growth Hacking",
  ],
  Trading: [
    "Stock Market Trading",
    "Forex Trading Mastery",
    "Options Trading Bootcamp",
    "Crypto Trading Essentials",
  ],
  KidsClubs: [
    "Basic Coding Scratch Level",
    "Game Development",
    "Artificial Intelligence (AI)",
    "Web Designing & Development",
  ],
  Services: [
    "SEO Consultation",
    "Amazon Store Setup",
    "Digital Marketing Management",
    "E-Commerce Strategy Consultation",
  ],
};

const Apply = () => {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    experience: "",
    goals: "",
    referral: "",
    international: false,
  });

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleCheckboxChange = (checked) => {
    setFormData((prev) => ({ ...prev, international: checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const airtableData = {
    fields: {
      "Full Name": formData.name,
      "Email": formData.email,
      "Phone": formData.phone,
      "Program Category": selectedCategory,
      "Program": selectedProgram
        ? programs[selectedCategory]?.find(
            (p) => p.toLowerCase().replace(/\s/g, "-") === selectedProgram
          ) || selectedProgram
        : "",
      "Education": formData.education,
      "Experience": formData.experience,
      "Goals": formData.goals,
      "Referral Source": formData.referral,
      "International Students": formData.international ? "Yes" : "No",
    },
  };

  try {
    const response = await axios.post(
      "https://api.airtable.com/v0/app6tkacMHylATKUY/tbl0wdhzwyPZHq5GE",
      airtableData,
      {
        headers: {

          "Content-Type": "application/json",
        },
      }
    );

    toast({
      title: "Application Submitted!",
      description: "We'll contact you soon with next steps.",
    });

    // Reset form after successful submission
    setFormData({
      name: "",
      email: "",
      phone: "",
      education: "",
      experience: "",
      goals: "",
      referral: "",
      international: false,
    });
    setSelectedCategory("");
    setSelectedProgram("");
  } catch (error) {
    console.error("Error submitting to Airtable:", error);
    toast({
      title: "Submission Failed",
      description: "An error occurred. Please try again later.",
      variant: "destructive",
    });
  }
};

  return (
    <>
      <Navbar />
      <main>
        <section className="relative py-20 min-h-screen bg-gray overflow-hidden">
          {/* Background Animation */}
          <div className="absolute inset-0 z-0 loginbackground">
            <div className="loginbackground-gridContainer">
              <div className="flex" style={{ gridArea: "top / start / 8 / end" }}>
                <div className="flex-grow bg-gradient-to-b from-white to-gray-100"></div>
              </div>
              <div className="flex" style={{ gridArea: "4 / 2 / auto / 5" }}>
                <div className="flex-grow box-divider--light-all-2 animationLeftRight tans3s"></div>
              </div>
              <div className="flex" style={{ gridArea: "6 / start / auto / 2" }}>
                <div className="flex-grow bg-empower-red opacity-50 animationUpDown tans4s"></div>
              </div>
              <div className="flex" style={{ gridArea: "7 / start / auto / 4" }}>
                <div className="flex-grow bg-empower-green animationLeftRight tans5s"></div>
              </div>
              <div className="flex" style={{ gridArea: "8 / 4 / auto / 6" }}>
                <div className="flex-grow bg-white animationDiagonal tans3s"></div>
              </div>
              <div className="flex" style={{ gridArea: "2 / 15 / auto / end" }}>
                <div className="flex-grow bg-empower-red animationRightLeft tans4s"></div>
              </div>
              <div className="flex" style={{ gridArea: "3 / 14 / auto / end" }}>
                <div className="flex-grow bg-empower-green opacity-50 animationUpDown tans5s"></div>
              </div>
              <div className="flex" style={{ gridArea: "4 / 17 / auto / 20" }}>
                <div className="flex-grow bg-white animationRightLeft tans3s"></div>
              </div>
              <div className="flex" style={{ gridArea: "5 / 14 / auto / 17" }}>
                <div className="flex-grow box-divider--light-all-2 animationLeftRight tans4s"></div>
              </div>
              <div className="flex" style={{ gridArea: "2 / 5 / auto / 8" }}>
                <div className="flex-grow bg-empower-red opacity-50 animationDiagonal tans5s"></div>
              </div>
              <div className="flex" style={{ gridArea: "3 / 8 / auto / 11" }}>
                <div className="flex-grow bg-empower-green animationLeftRight tans3s"></div>
              </div>
              <div className="flex" style={{ gridArea: "5 / 10 / auto / 13" }}>
                <div className="flex-grow bg-white opacity-50 animationUpDown tans4s"></div>
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col min-h-screen">
            <div className="text-center mb-12 pt-12 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                <span className="bg-gradient-to-r from-empower-red to-empower-green bg-clip-text text-transparent">
                  Apply Now
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Join our programs to unlock your potential and achieve your goals
              </p>
            </div>

            <div className="bg-white/95 backdrop-blur-sm p-10 rounded-2xl shadow-xl border border-gray-100/50 w-full animate-fade-in-up">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-900 font-bold text-base">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="rounded-xl border-gray-200 focus:border-none focus:ring-2 focus:ring-empower-green bg-white shadow-sm hover:shadow-md text-base h-12 transition-all duration-300 hover:scale-105"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-900 font-bold text-base">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="rounded-xl border-gray-200 focus:border-none focus:ring-2 focus:ring-empower-green bg-white shadow-sm hover:shadow-md text-base h-12 transition-all duration-300 hover:scale-105"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-gray-900 font-bold text-base">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    placeholder="Enter your phone number"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="rounded-xl border-gray-200 focus:border-none focus:ring-2 focus:ring-empower-green bg-white shadow-sm hover:shadow-md text-base h-12 transition-all duration-300 hover:scale-105"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="international"
                      checked={formData.international}
                      onCheckedChange={handleCheckboxChange}
                    />
                    <Label htmlFor="international" className="text-gray-900 font-bold text-base">
                      International Student
                    </Label>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-gray-900 font-bold text-base">
                      Program Category
                    </Label>
                    <Select
                      onValueChange={(value) => {
                        setSelectedCategory(value);
                        setSelectedProgram("");
                      }}
                      value={selectedCategory}
                    >
                      <SelectTrigger
                        id="category"
                        className="rounded-xl border-gray-200 focus:border-none focus:ring-2 focus:ring-empower-green bg-white shadow-sm hover:shadow-md text-base h-12 transition-all duration-300 hover:scale-105"
                      >
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent className="bg-white text-gray-900 border-gray-200 rounded-xl">
                        <SelectItem value="Certifications">Certifications</SelectItem>
                        <SelectItem value="ECommerce">E-Commerce</SelectItem>
                        <SelectItem value="Trading">Trading</SelectItem>
                        <SelectItem value="KidsClubs">Kids Clubs</SelectItem>
                        <SelectItem value="Services">Services</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedCategory && (
                    <div className="space-y-2">
                      <Label htmlFor="program" className="text-gray-900 font-bold text-base">
                        Program Selection
                      </Label>
                      <Select
                        onValueChange={setSelectedProgram}
                        disabled={!selectedCategory}
                        value={selectedProgram}
                      >
                        <SelectTrigger
                          id="program"
                          className="rounded-xl border-gray-200 focus:border-none focus:ring-2 focus:ring-empower-green bg-white shadow-sm hover:shadow-md text-base h-12 transition-all duration-300 hover:scale-105"
                        >
                          <SelectValue placeholder="Select a program" />
                        </SelectTrigger>
                        <SelectContent className="bg-white text-gray-900 border-gray-200 rounded-xl max-h-96 overflow-y-auto">
                          {selectedCategory === "Certifications" ? (
                            <>
                              <SelectGroup>
                                <SelectLabel className="text-empower-green font-bold text-base">
                                  Technical
                                </SelectLabel>
                                {programs.Certifications.Technical.map((program) => (
                                  <SelectItem
                                    key={program}
                                    value={program.toLowerCase().replace(/\s/g, "-")}
                                  >
                                    {program}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                              <SelectGroup>
                                <SelectLabel className="text-empower-green font-bold text-base">
                                  Other
                                </SelectLabel>
                                {programs.Certifications.Other.map((program) => (
                                  <SelectItem
                                    key={program}
                                    value={program.toLowerCase().replace(/\s/g, "-")}
                                  >
                                    {program}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </>
                          ) : (
                            <SelectGroup>
                              <SelectLabel className="text-empower-green font-bold text-base">
                                {selectedCategory}
                              </SelectLabel>
                              {programs[selectedCategory]?.map((program) => (
                                <SelectItem
                                  key={program}
                                  value={program.toLowerCase().replace(/\s/g, "-")}
                                >
                                  {program}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="education" className="text-gray-900 font-bold text-base">
                    Educational Background
                  </Label>
                  <Input
                    id="education"
                    placeholder="Your highest qualification"
                    value={formData.education}
                    onChange={handleInputChange}
                    className="rounded-xl border-gray-200 focus:border-none focus:ring-2 focus:ring-empower-green bg-white shadow-sm hover:shadow-md text-base h-12 transition-all duration-300 hover:scale-105"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-gray-900 font-bold text-base">
                    Relevant Experience
                  </Label>
                  <Textarea
                    id="experience"
                    placeholder="Briefly describe any relevant experience you have..."
                    rows={4}
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="rounded-xl border-gray-200 focus:border-none focus:ring-2 focus:ring-empower-green bg-white shadow-sm hover:shadow-md text-base transition-all duration-300 hover:scale-105"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="goals" className="text-gray-900 font-bold text-base">
                    Learning Goals
                  </Label>
                  <Textarea
                    id="goals"
                    placeholder="What do you hope to achieve with this program?"
                    rows={4}
                    value={formData.goals}
                    onChange={handleInputChange}
                    className="rounded-xl border-gray-200 focus:border-none focus:ring-2 focus:ring-empower-green bg-white shadow-sm hover:shadow-md text-base transition-all duration-300 hover:scale-105"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="referral" className="text-gray-900 font-bold text-base">
                    How did you hear about us?
                  </Label>
                  <Select
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, referral: value }))
                    }
                    value={formData.referral}
                  >
                    <SelectTrigger
                      id="referral"
                      className="rounded-xl border-gray-200 focus:border-none focus:ring-2 focus:ring-empower-green bg-white shadow-sm hover:shadow-md text-base h-12 transition-all duration-300 hover:scale-105"
                    >
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-gray-900 border-gray-200 rounded-xl">
                      <SelectItem value="social">Social Media</SelectItem>
                      <SelectItem value="friend">Friend/Family</SelectItem>
                      <SelectItem value="search">Search Engine</SelectItem>
                      <SelectItem value="advertisement">Advertisement</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-empower-red to-empower-green hover:from-empower-red/90 hover:to-empower-green/90 text-white font-bold text-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  Submit Application
                </Button>

                <p className="text-base text-gray-700 text-center mt-6">
                  By submitting this form, you agree to our{" "}
                  <a href="#" className="text-empower-green hover:underline font-semibold">
                    terms
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-empower-green hover:underline font-semibold">
                    privacy policy
                  </a>
                  .
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <style>{`
        .loginbackground {
          min-height: 100%;
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          top: 0;
          z-index: 0;
          overflow: hidden;
        }
        .loginbackground-gridContainer {
          display: grid;
          grid-template-columns: [start] 1fr [left-gutter] repeat(16, 86.6px) [left-gutter] 1fr [end];
          grid-template-rows: [top] 1fr [top-gutter] repeat(8, 64px) [bottom-gutter] 1fr [bottom];
          justify-content: center;
          margin: 0 -2%;
          transform: rotate(-12deg) skew(-12deg);
        }
        .flex {
          display: flex;
        }
        .flex-grow {
          flex-grow: 1;
        }
        .box-divider--light-all-2 {
          box-shadow: inset 0 0 0 2px #e3e8ee;
        }
        .animationLeftRight {
          animation: animationLeftRight 3s ease-in-out infinite;
        }
        .animationRightLeft {
          animation: animationRightLeft 4s ease-in-out infinite;
        }
        .animationUpDown {
          animation: animationUpDown 5s ease-out infinite;
        }
        .animationDiagonal {
          animation: animationDiagonal 4s ease-in-out infinite;
        }
        .tans3s {
          animation-duration: 3s;
        }
        .tans4s {
          animation-duration: 4s;
        }
        .tans5s {
          animation-duration: 5s;
        }
        @keyframes animationLeftRight {
          0% { transform: translateX(0px); }
          50% { transform: translateX(800px); }
          100% { transform: translateX(0px); }
        }
        @keyframes animationRightLeft {
          0% { transform: translateX(0px); }
          50% { transform: translateX(-800px); }
          100% { transform: translateX(0px); }
        }
        @keyframes animationUpDown {
          0% { transform: translateY(0px); }
          50% { transform: translateY(500px); }
          100% { transform: translateY(0px); }
        }
        @keyframes animationDiagonal {
          0% { transform: translate(0px, 0px); }
          50% { transform: translate(400px, 400px); }
          100% { transform: translate(0px, 0px); }
        }
        .animate-fade-in {
          animation: fadeIn 1s ease-in;
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-in;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
};

export default Apply;