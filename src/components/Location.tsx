import React from "react";
import { MapPin, Mail, Phone, Globe } from "lucide-react";

const Location = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="section-eyebrow mb-4">LOCAL ROOTS. GLOBAL AMBITION.</p><h2 className="section-title">Come meet your next chapter.</h2>
          <p className="section-subtitle">
            Based in Pakistan, Serving Globally
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
          <div className="lg:col-span-2 bg-[#f6f8f7] p-6 sm:p-8 rounded-3xl border border-slate-200">
            <h3 className="text-2xl font-bold mb-6">Visit us in Lahore</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 shrink-0 text-empower-green mr-3 mt-1" />
                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p className="text-gray-600">DHA Phase 5, Lahore, Pakistan</p>
                  <p className="text-gray-500 text-sm mt-1">
                    C, Empower Group by Salman Ashraf, 93, CCA St 5,<br />
                    Sector Phase 5 D.H.A, Lahore, 54910
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="w-5 h-5 shrink-0 text-empower-green mr-3 mt-1" />
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <a href="mailto:empowergroup9595@gmail.com" className="text-sm break-all text-gray-600 hover:text-empower-green">empowergroup9595@gmail.com</a>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="w-5 h-5 shrink-0 text-empower-green mr-3 mt-1" />
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <a href="tel:+923018069427" className="text-gray-600 hover:text-empower-green">+92 301 8069427</a>
                </div>
              </div>
              
              <div className="flex items-start">
                <Globe className="w-5 h-5 shrink-0 text-empower-green mr-3 mt-1" />
                <div>
                  <h4 className="font-semibold">Global Reach</h4>
                  <p className="text-gray-600">Our programs are available worldwide</p>
                </div>
              </div>
            </div><a href="https://www.google.com/maps/search/?api=1&amp;query=Empower+Group+DHA+Phase+5+Lahore" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-xl bg-white border border-slate-200 px-5 py-3 text-sm font-semibold hover:border-empower-green">Get directions</a>
          </div>
          
          <div className="lg:col-span-3 min-h-[320px] md:min-h-[420px] rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.672211456789!2d74.4108859152015!3d31.461066484710596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI3JzM5LjgiTiA3NMKwMjQnNDguMyJF!5e0!3m2!1sen!2s!4v1698765432100!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Empower Headquarters Location"
              className="bg-gray-200"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;