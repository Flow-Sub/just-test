const platforms = [
  { name: "Amazon", image: "amazon", width: "w-24 sm:w-28" },
  { name: "Shopify", image: "shopify", width: "w-28 sm:w-32" },
  { name: "eBay", image: "ebay", width: "w-20 sm:w-24" },
  { name: "TikTok", image: "tiktok", width: "w-24 sm:w-28" },
  { name: "Google", image: "google", width: "w-24 sm:w-28" },
];
const TrustedBy = () => (
  <section aria-label="Platforms you can learn about" className="border-y border-slate-200 bg-white py-10">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <p className="mb-7 text-center text-sm font-medium text-slate-500">Learn skills for the platforms you already know.</p>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:justify-between">
        {platforms.map(platform => <div key={platform.name} className="flex h-20 w-36 items-center justify-center rounded-2xl border border-slate-100 bg-white px-4 sm:w-40"><img src={`/brands/${platform.image}.svg`} alt={platform.name} className={`${platform.width} max-h-10 object-contain`} loading="lazy" width="128" height="40" /></div>)}
      </div>
    </div>
  </section>
);
export default TrustedBy;
