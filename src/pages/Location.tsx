import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowUpRight, Clock3, Globe, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const directions = "https://www.google.com/maps/search/?api=1&query=Empower+Group+93+CCA+DHA+Phase+5+Lahore";
const Location = () => (
  <div className="min-h-screen bg-white">
    <Navbar />
    <main>
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#f6f8f7] py-14 md:py-20">
        <div aria-hidden="true" className="absolute -right-20 -top-24 h-80 w-80 rounded-full border-[50px] border-emerald-100/60" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
          <div><p className="section-eyebrow mb-4">FIND US IN LAHORE</p><h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">Come say hello.<br /><span className="text-empower-green">Take your next step.</span></h1><p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">Visit our campus, meet the team, and find a course that fits your goals. We are here to help you get started.</p><div className="mt-7 flex flex-wrap gap-3"><a href={directions} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">Get directions<ArrowUpRight size={17} /></a><a href="tel:+923018069427" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800"><Phone size={16} />Call before you visit</a></div></div>
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><MapPin size={28} /></span><div><p className="font-semibold text-slate-900">DHA Phase 5</p><p className="mt-1 text-sm text-slate-500">Lahore, Pakistan</p></div></div>
        </div>
      </section>
      <section aria-labelledby="visit-title" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-3xl border border-slate-200 p-6 sm:p-8"><p className="section-eyebrow mb-3">YOUR VISIT, MADE SIMPLE</p><h2 id="visit-title" className="text-2xl font-bold text-slate-900">Our campus</h2><p className="mt-4 text-sm leading-7 text-slate-600">Empower Group, 93 CCA, Street 5,<br />DHA Phase 5, Lahore, 54910, Pakistan</p><div className="my-6 border-t border-slate-100" /><a href="tel:+923018069427" className="flex items-center gap-3 text-sm font-medium text-slate-700 hover:text-emerald-700"><Phone size={17} className="text-empower-green" />+92 301 8069427</a><a href="mailto:empowergroup9595@gmail.com" className="mt-4 block break-all text-sm text-slate-600 hover:text-emerald-700">empowergroup9595@gmail.com</a><a href="https://wa.me/923018069427" target="_blank" rel="noopener noreferrer" className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"><MessageCircle size={17} />Ask us on WhatsApp</a></div>
            <div className="rounded-3xl border border-slate-200 bg-[#f6f8f7] p-6 sm:p-8"><h3 className="mb-5 flex items-center gap-2 font-semibold text-slate-900"><Clock3 size={19} className="text-empower-green" />Campus hours</h3><dl className="space-y-3 text-sm">{[["Monday - Friday", "9:00 AM - 6:00 PM"], ["Saturday", "10:00 AM - 4:00 PM"], ["Sunday", "Closed"]].map(([day, hours]) => <div key={day} className="flex flex-wrap justify-between gap-2 border-b border-slate-200 pb-3 last:border-0 last:pb-0"><dt className="text-slate-500">{day}</dt><dd className="font-medium text-slate-800">{hours}</dd></div>)}</dl><p className="mt-5 text-xs leading-relaxed text-slate-500">Call us before you travel to arrange your visit.</p></div>
          </div>
          <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 lg:col-span-3"><div className="min-h-[360px] flex-1"><iframe src="https://maps.google.com/maps?q=Empower%20Group%2093%20CCA%20DHA%20Phase%205%20Lahore&output=embed" title="Find EmpowerX in DHA Phase 5, Lahore" className="h-full min-h-[360px] w-full border-0 lg:min-h-[580px]" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div><div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white p-5"><span className="flex items-center gap-2 text-sm text-slate-600"><MapPin size={17} className="text-empower-green" />DHA Phase 5, Lahore</span><a href={directions} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">Open in Google Maps<ArrowUpRight size={16} /></a></div></div>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-900 p-7 text-white sm:p-10 md:flex-row md:items-center"><div className="flex items-start gap-4"><Globe className="mt-1 hidden shrink-0 text-emerald-300 sm:block" size={30} /><div><h2 className="text-2xl font-bold">Not in Lahore? Learn from home.</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">Explore our online courses and learn useful skills wherever you live. Ask our team which course is right for you.</p></div></div><Link to="/book-call" className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 hover:bg-emerald-50">Find my course<ArrowUpRight size={17} /></Link></div>
      </section>
    </main>
    <Footer />
  </div>
);
export default Location;
