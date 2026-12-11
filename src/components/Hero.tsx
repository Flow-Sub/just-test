import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Check, ShoppingBag, GraduationCap, Sparkles } from "lucide-react";

const Hero = () => (
  <section aria-labelledby="hero-title" className="relative overflow-hidden bg-[#f6f8f7]">
    <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full bg-emerald-100/60 blur-3xl" />
    <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-2 text-[11px] font-semibold tracking-wide text-emerald-800 sm:text-xs"><Sparkles size={14} /> BIG DREAMS START WITH ONE SKILL</div>
          <h1 id="hero-title" className="text-[2.75rem] font-bold leading-[1.06] tracking-[-0.04em] text-slate-900 sm:text-6xl lg:text-[4.25rem]">Learn a skill.<br />Build your future.<br /><span className="text-empower-green">Aim for dollars.</span></h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">Your next opportunity could start here. Learn eCommerce, digital marketing, or tech skills with practical training, then explore freelance work and global clients.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#programs" className="inline-flex items-center justify-center gap-3 rounded-xl bg-slate-900 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-emerald-800">Find my course <ArrowUpRight size={18} /></a>
            <Link to="/book-call" className="inline-flex items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-slate-800 transition hover:border-emerald-600">Talk to an advisor <ArrowRight size={18} /></Link>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-slate-600">{["Practical training", "Expert guidance", "Skills for global work"].map(item => <span key={item} className="flex items-center gap-1.5"><Check size={15} className="text-emerald-600" />{item}</span>)}</div>
          <Link to="/certifications" className="mt-7 inline-flex items-center gap-2 border-t border-slate-200 pt-5 text-sm font-medium text-slate-600 hover:text-emerald-800"><GraduationCap size={20} className="text-empower-green" />Explore our certification courses<ArrowUpRight size={15} /></Link>
        </div>
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div aria-hidden="true" className="absolute -inset-3 rotate-2 rounded-[2rem] bg-emerald-100/70 sm:-inset-4" />
          <article className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_70px_-30px_rgba(15,65,45,0.3)]">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
              <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-emerald-800"><span className="h-2 w-2 rounded-full bg-emerald-500" /> LEARN IT. BUILD IT. LAUNCH IT.</span>
              <ShoppingBag size={19} className="shrink-0 text-emerald-700" />
            </div>
            <div className="bg-[#f7faf5] px-3 pt-3 sm:px-4 sm:pt-4">
              <img src="/shopify-training.png" alt="Shopify eCommerce training" width="1024" height="758" className="aspect-[1024/758] w-full rounded-2xl object-contain" fetchPriority="high" />
            </div>
            <div className="p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap gap-2"><span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-800">SHOPIFY & E-COMMERCE</span><span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-medium text-slate-600">Practical training</span></div>

              <Link to="/marketing/shopify-dropshipping" className="flex items-center justify-between gap-3 rounded-xl bg-[#123b30] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-800">Explore Shopify training <ArrowUpRight size={18} /></Link>
              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-500"><GraduationCap size={15} className="text-emerald-700" /> Learn the skills. Build your own opportunities.</div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
);
export default Hero;
