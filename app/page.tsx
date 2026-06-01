import Link from "next/link";

const products = [
  {
    name: "FarebooLogi",
    domain: "farebooslogi.com",
    href: "https://frontend-production-430f.up.railway.app",
    tag: "Live",
    tagColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    description:
      "End-to-end logistics management for African businesses. Track shipments, manage drivers, handle invoicing — all in one platform.",
    category: "Logistics SaaS",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
        <rect x="9" y="11" width="14" height="10" rx="2" />
        <circle cx="12" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
      </svg>
    ),
  },
  {
    name: "Coming Soon",
    domain: "—",
    href: null,
    tag: "In Development",
    tagColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    description:
      "The next Fareboos product is being built. Follow us for updates.",
    category: "TBA",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
];

function ArrowRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#080a0e]/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <span className="text-[15px] font-semibold tracking-tight text-white">
            fareboos
          </span>
          <a
            href="mailto:hello@fareboos.com"
            className="text-[13px] text-[#8b949e] hover:text-white transition-colors"
          >
            Contact
          </a>
        </div>
      </header>

      <main className="flex flex-col flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-white/[0.06]">
          {/* Subtle grid background */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          {/* Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/10 blur-[120px] pointer-events-none" />

          <div className="relative mx-auto max-w-6xl px-6 py-28 md:py-40">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-indigo-400 mb-6">
                Holding Company
              </p>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6">
                Building Africa&apos;s
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                  commerce infrastructure.
                </span>
              </h1>
              <p className="text-[17px] leading-relaxed text-[#8b949e] max-w-lg">
                Fareboos builds software that powers how African businesses
                move, sell, and grow — starting with logistics and expanding
                across commerce.
              </p>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="mx-auto max-w-6xl w-full px-6 py-20">
          <div className="mb-12">
            <h2 className="text-xs font-medium tracking-widest uppercase text-[#8b949e] mb-2">
              Products
            </h2>
            <p className="text-2xl font-semibold text-white">
              Our portfolio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </section>

        {/* About strip */}
        <section className="border-t border-white/[0.06]">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <Stat label="Founded" value="2025" />
              <Stat label="Products live" value="1" />
              <Stat label="Region" value="Africa" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="text-[13px] text-[#8b949e]">
            © {new Date().getFullYear()} Fareboos. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <a
              href="mailto:hello@fareboos.com"
              className="text-[13px] text-[#8b949e] hover:text-white transition-colors"
            >
              hello@fareboos.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProductCard({
  product,
}: {
  product: (typeof products)[number];
}) {
  const content = (
    <div
      className={`
        group relative flex flex-col h-full p-6 rounded-xl border border-white/[0.08] bg-white/[0.02]
        transition-all duration-200
        ${product.href ? "hover:border-white/[0.14] hover:bg-white/[0.04] cursor-pointer" : "opacity-60"}
      `}
    >
      <div className="flex items-start justify-between mb-5">
        <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-[#8b949e] group-hover:text-white transition-colors">
          {product.icon}
        </div>
        <span
          className={`text-[11px] font-medium px-2.5 py-1 rounded-full border ${product.tagColor}`}
        >
          {product.tag}
        </span>
      </div>

      <div className="flex-1">
        <p className="text-[11px] text-[#8b949e] uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <h3 className="text-[17px] font-semibold text-white mb-1">
          {product.name}
        </h3>
        {product.domain !== "—" && (
          <p className="text-[12px] text-indigo-400 mb-3">{product.domain}</p>
        )}
        <p className="text-[14px] text-[#8b949e] leading-relaxed">
          {product.description}
        </p>
      </div>

      {product.href && (
        <div className="mt-5 flex items-center gap-2 text-[13px] font-medium text-indigo-400 group-hover:text-indigo-300 transition-colors">
          Visit product
          <span className="translate-x-0 group-hover:translate-x-0.5 transition-transform">
            <ArrowRight />
          </span>
        </div>
      )}
    </div>
  );

  if (product.href) {
    return (
      <a href={product.href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <div>{content}</div>;
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] text-[#8b949e] uppercase tracking-wider mb-1">
        {label}
      </p>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  );
}
