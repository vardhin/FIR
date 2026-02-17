export default function Footer() {
  return (
    <footer id="footer" className="border-t border-white/[0.04] px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 sm:grid-cols-3">
          {/* About */}
          <div className="sm:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500/20 text-sm font-black text-primary-400">
                F
              </div>
              <span className="text-lg font-bold text-white">
                File It Responsibly
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-surface-400">
              FIR is a voice-powered, AI-guided tool designed to make filing First
              Information Reports accessible to everyone — regardless of literacy
              or language. Built with the belief that justice should have no
              barriers.
            </p>
            <p className="mt-4 text-sm text-surface-500">
              Supports Telugu, Hindi, Tamil, Kannada, and English.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-surface-300">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-surface-400">
              {[
                { label: "Home", id: "hero" },
                { label: "How It Works", id: "how-it-works" },
                { label: "File FIR", id: "chat" },
                { label: "Report", id: "report" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() =>
                      document
                        .getElementById(link.id)
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="transition-colors hover:text-primary-400"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.04] pt-8 sm:flex-row">
          <p className="text-xs text-surface-500">
            © {new Date().getFullYear()} File It Responsibly. Built for the people.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-surface-600">
              Made with ❤️ for accessible justice
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
