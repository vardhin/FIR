import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FIR_SECTION_LABELS } from "@/config/constants";
import {
  downloadAsTxt,
  downloadAsDocx,
  printFIR,
  downloadAsPDF,
} from "@/services/reportGenerator";

const SECTIONS = [
  { title: "Complainant Details", icon: "👤", fields: ["complainantName", "complainantAddress", "complainantPhone"] },
  { title: "Incident Details", icon: "📍", fields: ["incidentDate", "incidentTime", "incidentLocation", "incidentDescription"] },
  { title: "Accused Information", icon: "🔍", fields: ["accusedDescription"] },
  { title: "Witnesses & Evidence", icon: "📎", fields: ["witnessDetails", "evidenceDetails"] },
];

const LONG_FIELDS = ["incidentDescription", "accusedDescription", "witnessDetails", "evidenceDetails"];

export default function ReportSection({ report }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!report) return;
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
    );
  }, [report]);

  if (!report) {
    return (
      <section id="report" className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="glass-card rounded-3xl px-8 py-16">
            <div className="mb-4 text-5xl opacity-30">📋</div>
            <h3 className="mb-2 text-lg font-semibold text-surface-300">
              Your FIR Report Will Appear Here
            </h3>
            <p className="text-sm text-surface-500">
              Complete the conversation above to generate your report.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="report" ref={ref} className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <span className="mb-3 inline-block rounded-full bg-success/10 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-success">
            Report Ready
          </span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Your FIR Report
          </h2>
        </div>

        {/* Report card */}
        <div className="glass-card glow-indigo-lg overflow-hidden rounded-3xl">
          {/* Report header */}
          <div className="border-b border-white/[0.06] bg-gradient-to-r from-primary-500/10 to-transparent px-6 py-6 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">
                  First Information Report
                </h3>
                <p className="mt-1 text-sm text-surface-400">
                  Please review all details carefully
                </p>
              </div>
              <div className="text-left sm:text-right">
                <div className="inline-block rounded-lg bg-primary-500/15 px-3 py-1.5 font-mono text-sm font-bold text-primary-300 ring-1 ring-primary-500/20">
                  {report.firNumber}
                </div>
                <p className="mt-1.5 text-xs text-surface-500">
                  {report.filingDate} • {report.filingTime}
                </p>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="divide-y divide-white/[0.04]">
            {SECTIONS.map((section) => (
              <div key={section.title} className="px-6 py-5 sm:px-8">
                <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary-400">
                  <span>{section.icon}</span>
                  {section.title}
                </h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  {section.fields.map((field) => {
                    const isLong = LONG_FIELDS.includes(field);
                    return (
                      <div key={field} className={isLong ? "sm:col-span-2" : ""}>
                        <label className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-surface-500">
                          {FIR_SECTION_LABELS[field]}
                        </label>
                        <p
                          className={
                            isLong
                              ? "whitespace-pre-wrap rounded-xl bg-white/[0.02] p-3 text-sm leading-relaxed text-surface-200 ring-1 ring-white/[0.04]"
                              : "text-sm text-surface-200"
                          }
                        >
                          {report[field] || "N/A"}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Download/Print buttons */}
        <div className="no-print mt-8 flex flex-wrap items-center justify-center gap-3">
          <ActionButton
            onClick={() => downloadAsPDF(report)}
            icon={
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            }
            label="PDF"
            primary
          />
          <ActionButton
            onClick={() => printFIR(report)}
            icon={
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
              </svg>
            }
            label="Print"
          />
          <ActionButton
            onClick={() => downloadAsTxt(report)}
            icon={
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            }
            label="TXT"
          />
          <ActionButton
            onClick={() => downloadAsDocx(report)}
            icon={
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            }
            label="DOCX"
          />
        </div>
      </div>
    </section>
  );
}

function ActionButton({ onClick, icon, label, primary }) {
  return (
    <button
      onClick={onClick}
      className={
        primary
          ? "inline-flex items-center gap-2 rounded-xl bg-primary-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/20 transition-all hover:bg-primary-400 active:scale-95"
          : "glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-surface-300 transition-all hover:bg-white/[0.06] hover:text-white active:scale-95"
      }
    >
      {icon}
      {label}
    </button>
  );
}
