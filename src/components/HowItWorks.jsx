import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: "01",
    icon: "🎙️",
    title: "Speak Your Problem",
    desc: "Tap the microphone and explain what happened in your own language. No typing needed — just talk naturally.",
  },
  {
    num: "02",
    icon: "🤖",
    title: "AI Asks Follow-ups",
    desc: "Our assistant will ask you simple questions one by one to collect all necessary details for the FIR.",
  },
  {
    num: "03",
    icon: "📋",
    title: "Review Your FIR",
    desc: "Once all information is gathered, a complete FIR report is generated. Review every detail carefully.",
  },
  {
    num: "04",
    icon: "📥",
    title: "Download or Print",
    desc: "Save your FIR as PDF, TXT, or DOC. You can also print it directly. Your report, your way.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".step-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative px-6 py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block rounded-full bg-primary-500/10 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-primary-400">
            How It Works
          </span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Four simple steps
          </h2>
          <p className="mx-auto mt-4 max-w-md text-surface-400">
            Designed for everyone — even if you've never used a computer before.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="step-card glass-card group relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:scale-[1.02] hover:border-primary-500/20"
            >
              {/* Step number watermark */}
              <span className="absolute -right-2 -top-4 text-7xl font-black text-white/[0.03] transition-all group-hover:text-primary-500/[0.06]">
                {step.num}
              </span>

              <div className="relative z-10">
                <span className="mb-4 inline-block text-3xl">{step.icon}</span>
                <h3 className="mb-2 text-base font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-surface-400">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
