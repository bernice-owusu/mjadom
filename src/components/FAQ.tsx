import React, { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who is eligible to purchase from Mjadom Limited?",
    answer:
      "Products are strictly designated for registered health clinics, pharmaceutical manufacturers, authorized research institutions, and regulated international wholesale export. Recreational possession or use remains prohibited under Ghanaian law.",
  },
  {
    question: "Is medical cannabis legal in Ghana?",
    answer:
      "Yes. Mjadom operates under the Narcotics Control Commission Act, 2020 (Act 1019), the Amendment Act, 2023 (Act 1100), and the NACOC Regulations (L.I. 2475) and Fees Regulations (L.I. 2512), with activity-specific licensing overseen by the Narcotics Control Commission.",
  },
  {
    question: "What is the minimum order quantity?",
    answer:
      "The minimum order is 25 kg per batch. Engagements scale from pilot batches to commercial quarterly supply and multi-year, multi-ton off-take agreements.",
  },
  {
    question: "How are quality and potency verified?",
    answer:
      "Cultivation follows WHO-GACP guidelines, with testing performed under ISO/IEC 17025 accreditation. Every batch is HPLC-tested for potency and screened for heavy metals, pesticides, and microbial pathogens under ALCOA+ data integrity standards, and released with a batch Certificate of Analysis.",
  },
  {
    question: "What product formats are available?",
    answer:
      "Mjadom supplies cured dried flower, milled flos for compounding, and standardized supercritical CO2 botanical extract API with customizable cannabinoid ratios.",
  },
  {
    question: "Where do you export from and to which markets?",
    answer:
      "Export shipments depart from Kotoka International Airport (ACC) in Accra via cold-chain corridors to regulated markets including Germany, the United Kingdom, Canada, Australia, and the EU. Mjadom handles Single Convention permits, NACOC escort seals, and MoFA phytosanitary certification.",
  },
  {
    question: "How do I begin an off-take agreement?",
    answer:
      "Use the Off-Take Calculator to model volume, packaging, and freight, then submit a Supply Partnership Inquiry. The regulatory and export compliance team reviews credentials and dispatches the technical specification dossier within 24 hours.",
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Header Column */}
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
              <HelpCircle className="w-4 h-4 text-[var(--primary-dark)]" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-main)] tracking-tight text-balance">
              Institutional Purchasing &amp; Compliance
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              Clear answers for licensed distributors, healthcare providers, and
              regulatory partners evaluating Mjadom Limited. For anything not
              covered here, speak directly with our compliance team.
            </p>
          </div>

          {/* Accordion Column */}
          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              return (
                <div
                  key={item.question}
                  className="bg-cream rounded-2xl border border-black/5 overflow-hidden transition-colors"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="cursor-pointer w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left"
                    >
                      <span className="text-sm font-bold text-[var(--text-main)]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[var(--primary)] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    hidden={!isOpen}
                    className="px-5 sm:px-6 pb-5 -mt-1"
                  >
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed border-t border-black/5 pt-3">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
