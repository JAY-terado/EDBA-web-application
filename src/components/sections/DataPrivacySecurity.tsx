import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, Share2, CreditCard, Database, Users } from "lucide-react";

const privacyPillars = [
  {
    icon: Lock,
    title: "Role-Based Access Control",
    desc: "EDBA supports structured user access based on assigned roles and permissions, helping ensure that administrators, educators, and other authorized users can access the information relevant to their responsibilities.",
    color: "from-blue-600 to-indigo-600",
    bg: "bg-blue-50",
    accent: "text-blue-700",
    border: "border-blue-200",
  },
  {
    icon: Share2,
    title: "Controlled Information Sharing",
    desc: "Share institutional updates, announcements, and relevant information with designated users through EDBA's communication features. This helps institutions coordinate information sharing while maintaining appropriate access boundaries.",
    color: "from-cyan-500 to-blue-600",
    bg: "bg-cyan-50",
    accent: "text-cyan-700",
    border: "border-cyan-200",
  },
  {
    icon: CreditCard,
    title: "Organized Financial Records",
    desc: "Manage student fee details, payment records, and other financial information through EDBA's Fees & Payments capabilities, supporting better recordkeeping and visibility into institutional transactions.",
    color: "from-emerald-600 to-teal-600",
    bg: "bg-emerald-50",
    accent: "text-emerald-700",
    border: "border-emerald-200",
  },
  {
    icon: Database,
    title: "Reliable Data Management",
    desc: "Keep student, staff, academic, examination, and administrative information organized within the EDBA platform. A structured approach to digital record management helps institutions improve data accessibility and operational continuity.",
    color: "from-violet-600 to-purple-600",
    bg: "bg-violet-50",
    accent: "text-violet-700",
    border: "border-violet-200",
  },
  {
    icon: Users,
    title: "Confidential Student & Staff Information",
    desc: "EDBA brings essential institutional records together in a centralized environment, helping authorized users manage information systematically while supporting the institution's data privacy practices.",
    color: "from-amber-500 to-orange-500",
    bg: "bg-amber-50",
    accent: "text-amber-700",
    border: "border-amber-200",
  },
];

export default function DataPrivacySecurity() {
  return (
    <section
      id="data-privacy"
      className="py-20 sm:py-28 smart-display-tight:py-12 nest-hub:py-10 bg-[#111827] relative overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute top-0 right-0 h-96 w-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-96 w-96 bg-slate-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-5xl xl:max-w-[1160px] mx-auto mb-10 sm:mb-14 smart-display-tight:mb-8"
        >
          <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/30 mb-3 sm:mb-4 shadow-2xs">
            <ShieldCheck className="w-3 h-3" aria-hidden="true" />
            Data Privacy & Security
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] leading-tight text-white tracking-tight mb-4 whitespace-normal xl:whitespace-nowrap">
            Protecting Institutional Data.{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
              Building Digital Trust.
            </span>
          </h2>
          <p className="text-gray-300 text-xs sm:text-sm lg:text-[15px] leading-relaxed font-normal max-w-5xl xl:max-w-[1140px] mx-auto">
            EDBA is designed to help educational institutions manage student information, staff records, academic data, and administrative processes within a structured digital environment.<br className="hidden lg:inline" />{" "}
            With controlled access and organized information management, EDBA supports responsible data handling and helps institutions maintain the confidentiality of essential records.
          </p>
        </motion.div>

        {/* Privacy Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {privacyPillars.map((pillar, i) => {
            const Icon = pillar.icon;
            const columnClasses =
              i === 3
                ? "md:col-span-1 lg:col-span-2 lg:col-start-2"
                : i === 4
                ? "md:col-span-2 md:max-w-md md:mx-auto w-full lg:max-w-none lg:col-span-2 lg:col-start-4"
                : "md:col-span-1 lg:col-span-2";

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative bg-[#1F2937]/90 border border-gray-700/80 hover:border-blue-500/50 hover:bg-[#1F2937] rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col h-full ${columnClasses}`}
              >
                {/* Icon */}
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-tr ${pillar.color} flex items-center justify-center text-white mb-5 shadow-lg`}>
                  <Icon className="h-6 w-6" />
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-white text-base mb-3 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed font-normal flex-1">
                  {pillar.desc}
                </p>

                {/* Hover accent line */}
                <div className={`absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r ${pillar.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-full`} />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Trust Assurance */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 sm:mt-14 text-center px-4"
        >
          <p className="text-gray-300 text-sm sm:text-base font-medium tracking-tight max-w-5xl mx-auto lg:whitespace-nowrap">
            EDBA — Empowering education through responsible data management, controlled access, and digital trust.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
