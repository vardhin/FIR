import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroSection() {
  const containerRef = useRef(null);
  const fRef = useRef(null);
  const iRef = useRef(null);
  const rRef = useRef(null);
  const fExpandRef = useRef(null);
  const iExpandRef = useRef(null);
  const rExpandRef = useRef(null);
  const subtitleRef = useRef(null);
  const badgesRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states — expanded parts hidden
      gsap.set([fExpandRef.current, iExpandRef.current, rExpandRef.current], {
        width: 0,
        opacity: 0,
        overflow: "hidden",
        display: "inline-block",
      });
      gsap.set(subtitleRef.current, { opacity: 0, y: 20 });
      gsap.set(badgesRef.current, { opacity: 0, y: 20 });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.3,
      });

      // 1. Letters fly in
      tl.from(".fir-letter", {
        y: 80,
        opacity: 0,
        rotationX: -90,
        stagger: 0.12,
        duration: 0.9,
        ease: "back.out(1.7)",
      });

      // 2. Pause, then expand each letter into its full word
      tl.to(
        fExpandRef.current,
        { width: "auto", opacity: 1, duration: 0.7, ease: "power2.inOut" },
        "+=0.6"
      );
      tl.to(
        iExpandRef.current,
        { width: "auto", opacity: 1, duration: 0.5, ease: "power2.inOut" },
        "-=0.3"
      );
      tl.to(
        rExpandRef.current,
        { width: "auto", opacity: 1, duration: 0.7, ease: "power2.inOut" },
        "-=0.3"
      );

      // 3. Subtitle
      tl.to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.2");

      // 4. Badges
      tl.to(badgesRef.current, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3");

      // Background orbs floating
      gsap.to(".hero-orb", {
        y: "random(-20, 20)",
        x: "random(-15, 15)",
        duration: "random(4, 7)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.8, from: "random" },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToChat = () => {
    document.getElementById("chat")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="hero-orb absolute left-[20%] top-[25%] h-72 w-72 rounded-full bg-primary-500/[0.07] blur-[100px]" />
        <div className="hero-orb absolute right-[20%] top-[35%] h-96 w-96 rounded-full bg-primary-700/[0.05] blur-[120px]" />
        <div className="hero-orb absolute bottom-[25%] left-[35%] h-64 w-64 rounded-full bg-rose/[0.04] blur-[100px]" />
      </div>

      {/* Grid overlay */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

      {/* Content */}
      <div className="relative z-10 text-center">
        {/* FIR → File It Responsibly inline expansion */}
        <div className="mb-6 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1">
          {/* F - File */}
          <span className="flex items-baseline">
            <span
              ref={fRef}
              className="fir-letter inline-block bg-gradient-to-b from-white via-white to-surface-400 bg-clip-text text-7xl font-black text-transparent sm:text-8xl lg:text-9xl"
            >
              F
            </span>
            <span
              ref={fExpandRef}
              className="whitespace-nowrap bg-gradient-to-b from-surface-200 to-surface-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl lg:text-6xl"
            >
              ile
            </span>
          </span>

          {/* I - It */}
          <span className="flex items-baseline">
            <span
              ref={iRef}
              className="fir-letter inline-block bg-gradient-to-b from-white via-white to-surface-400 bg-clip-text text-7xl font-black text-transparent sm:text-8xl lg:text-9xl"
            >
              I
            </span>
            <span
              ref={iExpandRef}
              className="whitespace-nowrap bg-gradient-to-b from-surface-200 to-surface-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl lg:text-6xl"
            >
              t
            </span>
          </span>

          {/* R - Responsibly */}
          <span className="flex items-baseline">
            <span
              ref={rRef}
              className="fir-letter inline-block bg-gradient-to-b from-white via-white to-surface-400 bg-clip-text text-7xl font-black text-transparent sm:text-8xl lg:text-9xl"
            >
              R
            </span>
            <span
              ref={rExpandRef}
              className="whitespace-nowrap bg-gradient-to-b from-surface-200 to-surface-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl lg:text-6xl"
            >
              esponsibly
            </span>
          </span>
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-surface-400 sm:text-lg"
        >
          Voice-powered FIR filing assistant. Speak in your language — we handle
          the paperwork. No typing needed.
        </p>

        {/* Badges */}
        <div ref={badgesRef} className="flex flex-wrap items-center justify-center gap-3">
          {[
            { icon: "🎙️", text: "Voice Input" },
            { icon: "🌐", text: "Telugu & More" },
            { icon: "🤖", text: "AI Guided" },
            { icon: "📄", text: "Instant Report" },
          ].map((b) => (
            <span
              key={b.text}
              className="glass-subtle flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-surface-300"
            >
              <span>{b.icon}</span>
              {b.text}
            </span>
          ))}
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToChat}
          className="mx-auto mt-16 flex flex-col items-center gap-2 text-surface-500 transition-colors hover:text-primary-400"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll to begin</span>
          <svg
            className="h-5 w-5 animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  );
}
