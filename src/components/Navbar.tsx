import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const navigation = [
  { to: "/services", label: "Services" },
  { to: "/kids-club", label: "Kids Club" },
  { to: "/about", label: "About" },
  { to: "/certifications", label: "Certifications" },
  { to: "/location", label: "Location" },
];
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setIsMenuOpen(false); }, [pathname]);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") { setIsMenuOpen(false); setIsPopupOpen(false); } };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  const contact = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false);
    const section = document.getElementById("contact-us");
    if (section) { event.preventDefault(); section.scrollIntoView({ behavior: "smooth" }); }
  };
  const navClass = ({ isActive }: { isActive: boolean }) => `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? "bg-emerald-50 text-emerald-800" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`;
  return <>
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/95 shadow-[0_4px_24px_-16px_rgba(15,23,42,0.2)] backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-5">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="EmpowerX home">
            <img src="/empower-logo.jpeg" alt="" className="h-12 w-12 rounded-full ring-1 ring-slate-200 ring-offset-2" />
            <div><span className="text-xl font-bold tracking-tight text-slate-900">Empower<span className="text-empower-red">X</span></span><p className="mt-0.5 text-[10px] font-medium tracking-[0.16em] text-slate-500">LEARN. BUILD. GROW.</p></div>
          </Link>
          <div className="hidden items-center gap-0.5 xl:flex">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 data-[state=open]:bg-emerald-50 data-[state=open]:text-emerald-800">Training <ChevronDown size={14} /></DropdownMenuTrigger>
              <DropdownMenuContent align="start" sideOffset={16} className="w-64 rounded-2xl border-slate-200 p-2 shadow-xl">
                <DropdownMenuLabel className="px-3 text-xs tracking-wider text-slate-400">FIND YOUR NEXT SKILL</DropdownMenuLabel><DropdownMenuSeparator />
                {[{to: "/ecommerce", label: "eCommerce & Marketing"}, {to: "/marketing", label: "Digital Marketing"}, {to: "/trading", label: "Trading"}].map(item => <DropdownMenuItem key={item.to} asChild className="rounded-lg p-3"><Link to={item.to}>{item.label}<ArrowUpRight className="ml-auto h-4 w-4 text-slate-400" /></Link></DropdownMenuItem>)}
              </DropdownMenuContent>
            </DropdownMenu>
            {navigation.map(item => <NavLink key={item.to} to={item.to} className={navClass}>{item.label}</NavLink>)}
            <a href="/#contact-us" onClick={contact} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/book-call" className="hidden items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 sm:inline-flex"><Phone size={15} />Book a Call<ArrowUpRight size={15} /></Link>
            <button type="button" aria-label={isMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" onClick={() => setIsMenuOpen(!isMenuOpen)} className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 xl:hidden">{isMenuOpen ? <X size={21} /> : <Menu size={21} />}</button>
          </div>
        </div>
        {isMenuOpen && <div id="mobile-navigation" className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-slate-100 pb-5 pt-4 xl:hidden">
          <p className="mb-3 px-3 text-[10px] font-semibold tracking-widest text-slate-400">EXPLORE EMPOWERX</p>
          <div className="grid gap-1 sm:grid-cols-2">{[{to: "/ecommerce", label: "eCommerce Training"}, {to: "/marketing", label: "Digital Marketing"}, {to: "/trading", label: "Trading"}, ...navigation].map(item => <NavLink key={item.to} to={item.to} className={navClass}>{item.label}</NavLink>)}<a href="/#contact-us" onClick={contact} className="px-3 py-2.5 text-sm font-medium text-slate-600">Contact Us</a></div>
          <Link to="/book-call" className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-slate-900 p-3 text-sm font-semibold text-white sm:hidden">Book a Call<ArrowUpRight size={16} /></Link>
        </div>}
      </nav>
    </header>
    {createPortal(<div className="fixed z-[70]" style={{right: "max(1rem, env(safe-area-inset-right))", bottom: "max(1rem, env(safe-area-inset-bottom))"}}>
      {isPopupOpen && <div id="whatsapp-support" role="dialog" aria-label="WhatsApp support" className="absolute bottom-[76px] right-0 w-[min(320px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center gap-3 bg-[#075e54] p-5 text-white"><img src="/whatsapp.svg" alt="" className="h-7 w-7" /><div><p className="text-sm font-semibold">EmpowerX Support</p><p className="mt-0.5 text-xs text-white/75">Let us help you get started</p></div><button aria-label="Close WhatsApp support" onClick={() => setIsPopupOpen(false)} className="ml-auto rounded-lg p-1 hover:bg-white/10"><X size={18} /></button></div>
        <div className="p-5"><p className="mb-5 text-sm leading-relaxed text-slate-600">Have a question about training or services? Send our team a message.</p><a href="https://wa.me/923018069427?text=Hello%20EmpowerX%20Team!" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#128c4a] px-4 py-3 text-sm font-semibold text-white hover:bg-[#075e54]">Start a conversation <ArrowUpRight size={16} /></a></div>
      </div>}
      <button type="button" onClick={() => setIsPopupOpen(!isPopupOpen)} aria-label={isPopupOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"} aria-expanded={isPopupOpen} aria-controls="whatsapp-support" className="flex h-[60px] w-[60px] items-center justify-center rounded-full border-2 border-white bg-[#25d366] shadow-[0_6px_24px_rgba(0,0,0,0.2)] transition hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-emerald-700">{isPopupOpen ? <X size={27} className="text-white" /> : <img src="/whatsapp.svg" alt="" className="h-8 w-8" />}</button>
    </div>, document.body)}
  </>;
};
export default Navbar;
