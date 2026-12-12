const platforms = [
  { name: "Amazon", image: "amazon", width: "w-28 sm:w-32" },
  { name: "Shopify", image: "shopify", width: "w-32 sm:w-36" },
  { name: "eBay", image: "ebay", width: "w-24 sm:w-28" },
  { name: "TikTok", image: "tiktok", width: "w-10 sm:w-11" },
  { name: "Google", image: "google", width: "w-28 sm:w-32" },
];
const TrustedBy = () => (
  <section aria-label="Platforms covered in our training" className="border-y border-slate-200 bg-white py-12 md:py-14">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <p className="section-eyebrow mb-3 text-center">BIG PLATFORMS. REAL POSSIBILITIES.</p>
      <h2 className="mb-8 text-center text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">Learn the platforms. Build your business.</h2>
      <div className="flex flex-wrap items-stretch justify-center gap-3 sm:gap-5">
        {platforms.map(platform => <div key={platform.name} className="flex h-28 w-[calc(50%-0.5rem)] items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md sm:w-48 lg:flex-1"><img src={`/brands/${platform.image}.svg`} alt={platform.name} className={`${platform.width} max-h-12 object-contain`} loading="lazy" />{platform.name === "TikTok" && <span aria-hidden="true" className="text-2xl font-extrabold tracking-tight text-[#161823]">TikTok</span>}</div>)}
      </div>
    </div>
  </section>
);
export default TrustedBy;
