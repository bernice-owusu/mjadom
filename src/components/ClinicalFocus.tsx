import React from "react";
import {
  HeartPulse,
  Activity,
  Brain,
  Sparkles,
  ShieldCheck,
  FlaskConical,
  Award,
  Microscope,
} from "lucide-react";

interface TherapeuticArea {
  title: string;
  description: string;
  formulations: string[];
  icon: React.ReactNode;
}

const THERAPEUTIC_AREAS: TherapeuticArea[] = [
  {
    title: "Chronic & Neuropathic Pain",
    description:
      "High-THC Ghana Gold Med-1 flower is cultivated for severe, intractable pain and chronic neuropathic conditions requiring potent cannabinoid support.",
    formulations: ["High-THC 22.5%", "Balanced 1:1"],
    icon: <Activity className="w-5 h-5" />,
  },
  {
    title: "Oncology Palliative Care",
    description:
      "Documented flower and extract formats support palliative relief and appetite stimulation within supervised oncology programs.",
    formulations: ["High-THC 22.5%", "CO2 Extract API"],
    icon: <HeartPulse className="w-5 h-5" />,
  },
  {
    title: "Neurology & Movement Disorders",
    description:
      "Balanced and high-CBD formulations are developed for multiple sclerosis spasticity, refractory epilepsy and Lennox-Gastaut syndrome.",
    formulations: ["Balanced 1:1", "High-CBD 18.2%"],
    icon: <Brain className="w-5 h-5" />,
  },
  {
    title: "Mental Health & Sleep",
    description:
      "A synergistic 1:1 cannabinoid balance supports anxiety and PTSD modulation with reduced psychotropic intensity for daytime symptom control.",
    formulations: ["Balanced 1:1"],
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    title: "Inflammatory & Autoimmune",
    description:
      "Low-THC, high-CBD medical flower is intended for rheumatoid arthritis, inflammatory bowel conditions and neuro-inflammation compounding.",
    formulations: ["High-CBD 18.2%", "Balanced 1:1"],
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    title: "Clinical Compounding & Dosing",
    description:
      "Standardized supercritical CO2 botanical API enables oral drops, capsule manufacturing and precision sublingual dosing.",
    formulations: ["CO2 Extract API"],
    icon: <FlaskConical className="w-5 h-5" />,
  },
];

const ACCREDITATIONS = [
  "NACOC Statutory Licensing",
  "WHO-GACP Phase 1",
  "ISO/IEC 17025 Testing",
  "Single Convention Export",
  "MoFA Plant Protection",
];

export const ClinicalFocus: React.FC = () => {
  return (
    <section
      id="therapeutic-areas"
      className="py-20 lg:py-28 bg-white border-t border-black/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
            <HeartPulse className="w-4 h-4 text-[var(--primary-dark)]" />
            <span>Clinical Focus · Therapeutic Areas</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-main)] tracking-tight text-balance">
            Formulations Aligned to Documented Therapeutic Areas
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            Every Mjadom cultivar is developed around defined clinical targets
            for licensed healthcare providers. Product monographs and batch
            certificates document cannabinoid profiles for regulated
            prescribing and compounding.
          </p>
        </div>

        {/* Therapeutic Area Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {THERAPEUTIC_AREAS.map((area) => (
            <div
              key={area.title}
              className="bg-cream rounded-3xl p-6 sm:p-7 border border-black/5 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="w-11 h-11 rounded-2xl bg-white border border-[var(--primary)]/20 flex items-center justify-center text-[var(--primary)] mb-4">
                {area.icon}
              </div>

              <h3 className="text-base font-bold text-[var(--text-main)] mb-2">
                {area.title}
              </h3>

              <p className="text-xs text-[var(--text-muted)] leading-relaxed flex-1">
                {area.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-black/5">
                {area.formulations.map((f) => (
                  <span
                    key={f}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white text-[var(--primary-dark)] border border-black/5"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Accreditation Band */}
        <div className="mt-12 rounded-3xl bg-[var(--dark-teal)] p-6 sm:p-8 text-white border border-white/10 shadow-xl">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)] mb-4">
            <Award className="w-4 h-4" />
            <span>Compliance &amp; Accreditation Framework</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {ACCREDITATIONS.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-white/90"
              >
                <Microscope className="w-3.5 h-3.5 text-[var(--primary-lighter)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
