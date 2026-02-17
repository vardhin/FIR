import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "how-it-works", label: "How It Works" },
  { id: "chat", label: "File FIR" },
  { id: "report", label: "Report" },
  { id: "footer", label: "About" },
];

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Determine active section
      const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean);
      let current = "hero";
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 200) current = section.id;
      }
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={cn(
        "no-print fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "glass py-3 shadow-lg shadow-black/20"
          : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <button
          onClick={() => scrollTo("hero")}
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-80"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500/20 text-sm font-black text-primary-400">
            F
          </div>
          <span>
            FIR<span className="ml-1 text-xs font-normal text-surface-400">v1.0</span>
          </span>
        </button>

        {/* Nav Links */}
        <div className="hidden items-center gap-1 rounded-full border border-white/5 bg-white/[0.03] p-1 backdrop-blur-md sm:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300",
                active === item.id
                  ? "bg-primary-500/20 text-primary-300 shadow-sm shadow-primary-500/10"
                  : "text-surface-400 hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => scrollTo("chat")}
          className="rounded-full bg-primary-500/15 px-5 py-2 text-xs font-semibold text-primary-300 ring-1 ring-primary-500/20 transition-all hover:bg-primary-500/25 hover:ring-primary-500/40 active:scale-95"
        >
          Start Filing →
        </button>
      </div>
    </nav>
  );
}
