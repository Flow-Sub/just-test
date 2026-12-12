import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Check, ShoppingBag, GraduationCap, Sparkles, Globe2, TrendingUp } from "lucide-react";

const Hero = () => (
  <section aria-labelledby="hero-title" className="relative overflow-hidden bg-[#f6f8f7]">
    <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full bg-indigo-100/60 blur-3xl" />
    <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-[11px] font-semibold tracking-wide text-indigo-700 sm:text-xs"><Sparkles size={14} /> BIG DREAMS START WITH ONE SKILL</div>
          <h1 id="hero-title" className="text-[2.75rem] font-bold leading-[1.06] tracking-[-0.04em] text-slate-900 sm:text-6xl lg:text-[4.25rem]">Build skills.<br /><span className="text-[#df2334]">Launch a business.</span><br /><span className="text-[#4055e8]">Go global.</span></h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">Start your journey in Amazon, online business, and digital skills. Get practical training to build a business, work with global clients, and explore earning in dollars.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#programs" className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#4055e8] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-[#3043ca]">Find my course <ArrowUpRight size={18} /></a>
            <a href="https://cal.com/empowerx-pycdqd/15min" className="inline-flex items-center justify-center gap-3 rounded-xl border border-indigo-200 bg-white px-6 py-4 text-sm font-semibold text-indigo-700 transition hover:border-indigo-400 hover:bg-indigo-50">Talk to an advisor <ArrowRight size={18} /></a>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-slate-600">{["Practical training", "Expert guidance", "Skills for global work"].map(item => <span key={item} className="flex items-center gap-1.5"><Check size={15} className="text-indigo-600" />{item}</span>)}</div>
          <Link to="/certifications" className="mt-7 inline-flex items-center gap-2 border-t border-indigo-100 pt-5 text-sm font-semibold text-indigo-700 transition hover:text-indigo-900"><GraduationCap size={20} className="text-indigo-600" />Explore our certification courses<ArrowUpRight size={15} /></Link>
        </div>
        <div className="relative mx-auto w-full max-w-xl py-6 sm:px-3 lg:max-w-none">
          <Link to="/marketing/amazon-fba" aria-label="Explore Amazon business training" className="group block focus-visible:rounded-xl">
            <img src="/amazon-training.jpeg" alt="EmpowerX fast-track Amazon training: business setup, product research, sourcing, listings, and growth" width="1152" height="864" className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transform-none" fetchPriority="high" />
          </Link>
          <Link to="/marketing/amazon-fba" className="absolute -top-1 left-2 inline-flex items-center gap-2 rounded-full border border-slate-100 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-lg transition hover:bg-orange-50 motion-safe:animate-float sm:-left-5 sm:px-4 sm:py-3"><ShoppingBag size={18} className="text-orange-500" />Amazon & Business<ArrowUpRight size={14} /></Link>
          <span aria-hidden="true" className="pointer-events-none absolute right-1 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo-600 shadow-lg motion-safe:animate-float sm:-right-3 sm:h-12 sm:w-12" style={{animationDelay: "1s"}}><Globe2 size={23} /></span>
          <a href="https://cal.com/empowerx-pycdqd/15min" className="absolute -bottom-2 right-2 inline-flex items-center gap-2 rounded-full border border-slate-100 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 shadow-lg transition hover:bg-indigo-50 motion-safe:animate-float sm:-right-4 sm:px-4 sm:py-3" style={{animationDelay: "1.5s"}}><TrendingUp size={18} className="text-indigo-600" />Build skills. Grow globally.<ArrowUpRight size={14} /></a>
        </div>
      </div>
    </div>
  </section>
);
export default Hero;
