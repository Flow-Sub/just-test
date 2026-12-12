import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BarChart3, BookOpen, Code2, Compass, MousePointer2, ShoppingBag, Sparkles, Target, TrendingUp } from "lucide-react";

const paths = [
  {
    title: "Digital Marketing", label: "TURN CLICKS INTO OPPORTUNITY", number: "01",
    description: "Get creative. Get strategic. Learn how brands reach the right people online.",
    icon: TrendingUp, detailIcon: Target, link: "/marketing", goal: "For future marketers & creative thinkers",
    surface: "bg-[#edf6f0]", ink: "text-[#216346]", accent: "bg-[#216346]", outline: "border-[#d7e9dd]",
    skills: ["SEO", "Paid ads", "AI tools"],
    courses: [
      { title: "Complete SEO Training", description: "Help businesses get discovered.", to: "/marketing/complete-seo-training" },
      { title: "Google Ads Boot Camp", description: "Build campaigns with a purpose.", to: "/marketing/google-ads-bootcamp" },
      { title: "Digital Marketing with AI", description: "Bring smarter tools to your workflow.", to: "/marketing/digital-marketing-ai" },
    ],
  },
  {
    title: "E-Commerce", label: "BUILD SOMETHING OF YOUR OWN", number: "02",
    description: "From your first product to your own online store. Explore the business of selling online.",
    icon: ShoppingBag, detailIcon: BarChart3, link: "/ecommerce", goal: "For aspiring founders & business builders",
    surface: "bg-[#fff1ec]", ink: "text-[#b74c36]", accent: "bg-[#b74c36]", outline: "border-[#f2dcd3]",
    skills: ["Amazon", "Online stores", "TikTok Shop"],
    courses: [
      { title: "Amazon USA/UK Mastery", description: "Explore selling in the USA and UK markets.", to: "/marketing/amazon-usa-uk" },
      { title: "Amazon FBA Wholesale", description: "Understand sourcing and fulfillment.", to: "/marketing/amazon-fba" },
      { title: "TikTok Shop Selling", description: "Connect content with commerce.", to: "/marketing/tiktok-shop" },
    ],
  },
  {
    title: "Tech & Design", label: "MAKE YOUR IDEAS REAL", number: "03",
    description: "Create websites, explore code, and build the digital skills to bring your ideas to life.",
    icon: Code2, detailIcon: MousePointer2, link: "/certifications", goal: "For curious minds & hands-on creators",
    surface: "bg-[#eef1fb]", ink: "text-[#4c5eaa]", accent: "bg-[#4c5eaa]", outline: "border-[#dde2f5]",
    skills: ["Web development", "Python", "Design"],
    courses: [
      { title: "Web Development", description: "Start building for the web.", to: "/certifications/web-development" },
      { title: "Python Programming", description: "Explore the possibilities of code.", to: "/certifications" },
      { title: "Graphic Design", description: "Turn ideas into visual stories.", to: "/certifications" },
    ],
  },
];

const Programs = () => (
  <section id="programs" aria-labelledby="programs-title" className="bg-white py-16 md:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="section-eyebrow mb-4">SMALL STEPS. BIG POSSIBILITIES.</p>
        <h2 id="programs-title" className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Find your path forward.</h2>
        <p className="mt-5 text-base leading-relaxed text-slate-500 md:text-lg">A new skill could be the start of something big. Find what excites you and take your next step with EmpowerX.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {paths.map(path => <article key={path.title} className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_20px_50px_-20px_rgba(15,23,42,0.25)]">
          <div className={`relative overflow-hidden border-b p-6 sm:p-7 ${path.surface} ${path.outline}`}>
            <div aria-hidden="true" className={`absolute -right-10 -top-10 h-48 w-48 rounded-full border-[28px] border-current opacity-[0.04] ${path.ink}`} />
            <div className="relative flex items-center justify-between">
              <span className={`rounded-full border bg-white/70 px-3 py-1.5 text-[10px] font-bold tracking-wider ${path.ink} ${path.outline}`}>LEARNING PATH {path.number}</span>
              <ArrowUpRight size={20} className={`${path.ink} transition group-hover:-translate-y-1 group-hover:translate-x-1`} />
            </div>
            <div aria-hidden="true" className="relative my-7 flex h-24 items-center justify-center">
              <div className={`absolute h-24 w-24 rotate-[-12deg] rounded-3xl border bg-white/40 ${path.outline}`} />
              <div className={`relative flex h-20 w-20 items-center justify-center rounded-2xl shadow-lg transition duration-300 group-hover:rotate-6 ${path.accent}`}><path.icon size={36} strokeWidth={1.5} className="text-white" /></div>
              <div className={`absolute left-[calc(50%+32px)] top-0 rounded-xl border bg-white p-2.5 shadow-sm ${path.outline}`}><path.detailIcon size={19} className={path.ink} /></div>
              <Sparkles size={21} className={`absolute right-[calc(50%+50px)] top-4 ${path.ink}`} />
            </div>
            <p className={`relative text-[10px] font-bold tracking-[0.12em] ${path.ink}`}>{path.label}</p>
            <h3 className="relative mt-2 text-2xl font-bold text-slate-900"><Link to={path.link} className="rounded focus-visible:outline-offset-4">{path.title}</Link></h3>
            <p className="relative mt-3 min-h-[72px] text-sm leading-6 text-slate-600">{path.description}</p>
            <div className="relative mt-4 flex flex-wrap gap-1.5">{path.skills.map(skill => <span key={skill} className="rounded-md bg-white/80 px-2.5 py-1 text-[11px] font-medium text-slate-600">{skill}</span>)}</div>
          </div>
          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <p className="mb-4 flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-slate-400"><BookOpen size={14} /> EXPLORE THE COURSES</p>
            <ul className="divide-y divide-slate-100">{path.courses.map(course => <li key={course.title}><Link to={course.to} className="group/course -mx-2 flex items-center justify-between gap-3 rounded-xl px-2 py-4 transition hover:bg-slate-50"><div><h4 className="text-sm font-semibold text-slate-800 group-hover/course:text-emerald-800">{course.title}</h4><p className="mt-1 text-xs leading-relaxed text-slate-500">{course.description}</p></div><ArrowUpRight size={16} className="shrink-0 text-slate-400 transition group-hover/course:text-emerald-700" /></Link></li>)}</ul>
            <div className="mt-auto pt-5"><Link to={path.link} className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 ${path.accent}`}>Explore this path <ArrowRight size={17} /></Link><p className="mt-3 text-center text-[11px] leading-relaxed text-slate-500">{path.goal}</p></div>
          </div>
        </article>)}
      </div>
      <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-[#f6f8f7] p-5 sm:flex-row sm:p-6">
        <div className="flex items-center gap-4"><span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 sm:flex"><Compass size={22} /></span><div><h3 className="text-sm font-semibold text-slate-900">Not sure where to start?</h3><p className="mt-1 text-sm text-slate-500">Tell us your goals. We will help you find your fit.</p></div></div>
        <a href="https://cal.com/empowerx-pycdqd/15min" className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-800 ring-1 ring-slate-200 transition hover:text-emerald-800 hover:ring-emerald-300">Get free guidance <ArrowUpRight size={16} /></a>
      </div>
    </div>
  </section>
);
export default Programs;
