import { Link } from "react-router-dom";
import { ArrowUpRight, HeartHandshake, Lightbulb, Quote } from "lucide-react";

const About = () => (
  <section className="bg-[#f6f8f7] py-16 md:py-24">
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
      <div className="relative pb-8 pr-5 sm:pr-10">
        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format" alt="People collaborating and learning together" className="aspect-[4/4] w-full rounded-[2rem] object-cover" loading="lazy" />
        <div className="absolute bottom-0 right-0 max-w-[85%] rounded-2xl border border-slate-100 bg-white p-6 shadow-xl sm:max-w-xs"><Quote className="mb-3 text-empower-green" size={26} /><p className="text-lg font-semibold leading-snug text-slate-900">A new skill can open a new way to earn.</p><p className="mt-3 text-xs text-slate-500">Learn step by step. Put your skills to work.</p></div>
      </div>
      <div>
        <p className="section-eyebrow">SKILLS FOR EVERY GENERATION</p>
        <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">Learn a skill.<br />Start your earning journey.</h2>
        <p className="mt-5 text-base leading-relaxed text-slate-600">Whether you are a student, a parent, or starting fresh, we make digital skills easy to learn. Learn to build websites, sell online, or market a business, then use your skills to explore freelance work, a job, or your own business.</p>
        <div className="my-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5"><Lightbulb className="mb-3 text-empower-red" size={24} /><h3 className="font-semibold text-slate-900">Learn by doing</h3><p className="mt-2 text-sm leading-relaxed text-slate-500">Build useful skills through clear lessons and practical projects.</p></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5"><HeartHandshake className="mb-3 text-empower-green" size={24} /><h3 className="font-semibold text-slate-900">For every generation</h3><p className="mt-2 text-sm leading-relaxed text-slate-500">Students, parents, and career changers can all take their next step.</p></div>
        </div>
        <Link to="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-empower-green">Get to know EmpowerX <ArrowUpRight size={18} /></Link>
      </div>
    </div>
  </section>
);
export default About;
