import { FELLOWSHIPS } from "../data";
import { BookOpen, Calendar, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Fellowship() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section className="py-14 sm:py-20 border-b border-[#E5E5E5] dark:border-[#222222]" id="fellowship">
      
      {/* Section Header */}
      <div className="relative">
        <div className="absolute -top-[76px] sm:-top-[96px] left-0 pointer-events-none scroll-snap-target" />
        <motion.div 
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 mb-8" 
          id="fellowship-header"
        >
          <BookOpen className="w-5 h-5 text-[#FF4B00]" />
          <h2 className="text-xl sm:text-2xl font-semibold text-[#111111] dark:text-[#FAFAFA]" id="fellowship-title">
            Current Fellowship
          </h2>
        </motion.div>
      </div>

      {/* Fellowship Content */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-20px" }}
        className="space-y-6"
        id="fellowship-container"
      >
        {FELLOWSHIPS.map((fellow, idx) => {
          const isOngoing = fellow.active || fellow.duration.toLowerCase().includes("present");
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative border border-[#E5E5E5] dark:border-[#222222] bg-[#FAFAFA]/40 dark:bg-[#1A1A1C]/20 p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:border-[#FF4B00]/30 hover:shadow-[0_12px_30px_rgba(255,75,0,0.04)]"
              id={`fellowship-item-${idx}`}
            >
              {/* Pulsing ongoing status header badge */}
              {isOngoing && (
                <div className="absolute top-6 right-6 flex items-center gap-1.5 bg-[#FF4B00]/5 dark:bg-[#FF4B00]/10 px-2.5 py-1 rounded-full border border-[#FF4B00]/10">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4B00]/60 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#FF4B00]"></span>
                  </span>
                  <span className="text-[10px] font-mono font-bold text-[#FF4B00] uppercase tracking-wider">Active Focus</span>
                </div>
              )}

              {/* Fellowship Meta Info */}
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4 pr-24">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#111111] dark:text-[#FAFAFA] mb-1">
                    {fellow.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-[#FF4B00] font-medium uppercase tracking-wider font-mono">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{fellow.cohort}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[#6B6B6B] dark:text-[#A1A1AA] font-mono shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{fellow.duration}</span>
                </div>
              </div>

              {/* Description */}
              {fellow.description && (
                <p className="text-sm sm:text-[14.5px] text-[#6B6B6B] dark:text-[#A1A1AA] leading-relaxed mb-5 max-w-3xl">
                  {fellow.description}
                </p>
              )}

              {/* Bullet Details */}
              {fellow.bulletPoints && fellow.bulletPoints.length > 0 && (
                <ul className="space-y-3 max-w-3xl border-t border-[#E5E5E5]/40 dark:border-[#222222]/40 pt-5">
                  {fellow.bulletPoints.map((bp, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-[#374151] dark:text-[#E5E7EB] leading-relaxed">
                      <span className="text-[#FF4B00] font-serif font-black select-none mt-0.5">•</span>
                      <span>{bp}</span>
                    </li>
                  ))}
                </ul>
              )}

            </motion.div>
          );
        })}
      </motion.div>

    </section>
  );
}
