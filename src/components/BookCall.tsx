import React, { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MessageSquare, Send } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const BookCall = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const airtableData = {
      fields: {
        "Full Name": formData.name,
        "Email": formData.email,
        "Phone Number": formData.phone,
        "Message": formData.message,
      },
    };

    try {
      const response = await axios.post(
        "https://api.airtable.com/v0/app6tkacMHylATKUY/tblAK0kO4ensZtUxq",
        airtableData,
        {
          headers: {

            "Content-Type": "application/json",
          },
        }
      );

      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. We'll get back to you soon.",
      });

      // Reset form after successful submission
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting to Airtable:", error);
      toast({
        title: "Submission Failed",
        description: "An error occurred. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section py-16 md:py-24 bg-[#f6f8f7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="section-eyebrow mb-4">LET US MAKE IT HAPPEN</p>
          <h2 className="section-title">Your next step starts with a conversation.</h2>
          <p className="section-subtitle">
            Tell us what you have in mind. We will help you find the right training or support for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-stretch">
          {/* Left: Contact Form */}
          <div className="bg-white p-6 sm:p-9 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Send us a message</h3><p className="text-sm text-slate-500 mb-7">A little about you and what you would like to achieve.</p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name" autoComplete="name"
                  placeholder="Enter your full name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email" autoComplete="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone" type="tel" autoComplete="tel"
                  placeholder="Enter your phone number"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Your Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us how we can assist you..."
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full h-12 rounded-xl bg-slate-900 hover:bg-slate-800 text-white gap-2">
                {isSubmitting ? "Sending..." : "Send Message"} <Send size={16} />
              </Button>
            </form>
          </div>

          {/* Right: Contact Info */}
          <div className="rounded-3xl bg-slate-900 p-6 sm:p-9 space-y-5"><span className="inline-flex rounded-full border border-white/20 px-3 py-1 text-xs text-emerald-300">WE ARE HERE TO HELP</span><h3 className="text-3xl font-bold text-white">Good ideas start<br />with a hello.</h3><p className="text-sm leading-relaxed text-slate-300 pb-3">Questions about programs, services, or where to begin? Choose the way that works for you.</p>
            <div className="flex items-start gap-1 bg-white/5 p-5 rounded-2xl border border-white/10">
              <Mail className="w-6 h-6 text-emerald-300 mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-white">Email Us</h3>
                <p className="text-slate-300 text-sm leading-relaxed mt-2">
                  Reach out anytime at{" "}
                  <a href="mailto:empowergroup9595@gmail.com" className="text-emerald-300 break-all hover:underline">
                    empowergroup9595@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-1 bg-white/5 p-5 rounded-2xl border border-white/10">
              <Phone className="w-6 h-6 text-emerald-300 mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-white">Call Us</h3>
                <p className="text-slate-300 text-sm leading-relaxed mt-2">
                  Give us a ring at{" "}
                  <a href="tel:+923018069427" className="text-emerald-300 break-all hover:underline">
                    +92 301 8069427
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-1 bg-white/5 p-5 rounded-2xl border border-white/10">
              <MessageSquare className="w-6 h-6 text-emerald-300 mr-4 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-white">Live Chat</h3>
                <p className="text-slate-300 text-sm leading-relaxed mt-2">
                  Chat with us instantly via our WhatsApp support{" "}
                  <a href="https://wa.me/923018069427" className="text-emerald-300 break-all hover:underline">
                    here
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookCall;
