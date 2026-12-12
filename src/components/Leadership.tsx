import React from "react";
import { Mail, Users, MapPin, Phone, ArrowUpRight } from "lucide-react";

interface Executive {
  name: string;
  role: string;
  initials: string;
  email: string;
}

const EXECUTIVES: Executive[] = [
  {
    name: "Jamal Mustapha",
    role: "Chief Executive Officer",
    initials: "JM",
    email: "jamal.mustapha@mjadomlimited.com",
  },
  {
    name: "Thomas Baafi",
    role: "Executive Director",
    initials: "TB",
    email: "thomas.baafi@mjadomlimited.com",
  },
  {
    name: "Afua Sarpong",
    role: "Chief Operations Officer",
    initials: "AS",
    email: "afua.sarpong@mjadomlimited.com",
  },
];

export const Leadership: React.FC = () => {
  return (
    <section
      id="leadership"
      className="py-20 lg:py-28 bg-cream border-t border-black/5 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
            <Users className="w-4 h-4 text-[var(--primary-dark)]" />
            <span>Corporate Governance · Executive Leadership</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-main)] tracking-tight text-balance">
            The Team Steering Mjadom Limited
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            A leadership team uniting regulatory expertise, agribusiness
            operations, and international pharmaceutical trade to deliver
            compliant, export-ready medical cannabis from Ghana.
          </p>
        </div>

        {/* Executive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXECUTIVES.map((exec) => (
            <div
              key={exec.email}
              className="group relative bg-white rounded-3xl p-6 sm:p-7 border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[var(--primary)] to-[var(--primary-light)]" />

              <div>
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-[var(--primary)] to-[var(--primary-light)] text-white flex items-center justify-center text-xl font-bold tracking-tight shadow-md">
                    {exec.initials}
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-gold)] shadow-sm" />
                </div>

                <h3 className="text-lg font-bold text-[var(--text-main)] group-hover:text-[var(--primary-dark)] transition-colors">
                  {exec.name}
                </h3>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-gold-dark)] mt-1">
                  {exec.role}
                </p>
              </div>

              <a
                href={`mailto:${exec.email}`}
                className="mt-6 pt-4 border-t border-black/5 flex items-center gap-2 text-xs font-semibold text-[var(--primary-dark)] hover:text-[var(--primary)] transition-colors"
              >
                <Mail className="w-4 h-4 text-[var(--primary)] shrink-0" />
                <span className="truncate">{exec.email}</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          ))}
        </div>

        {/* Head Office Contact Strip */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3.5 p-5 rounded-2xl bg-white border border-black/5 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center text-[var(--primary)] shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)]/70">
                Registered Head Office
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                4 Asafoatse Gyahene CL, GA-032-7246, Accra, Ghana
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-5 rounded-2xl bg-white border border-black/5 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center text-[var(--primary)] shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)]/70">
                Institutional Inquiries
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                +233 (0) 30 298 4421 · +233 (0) 24 518 9033
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
