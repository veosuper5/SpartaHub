import { motion, useInView } from "framer-motion";
import { MousePointerClick, ShieldCheck, Download, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const icons: LucideIcon[] = [MousePointerClick, ShieldCheck, Download, Zap];

const StepCard = ({ index, icon: Icon, title, description }: { index: number; icon: LucideIcon; title: string; description: string }) => {
  const isReversed = index % 2 !== 0;
  const num = String(index + 1).padStart(2, "0");
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      className={`flex items-center justify-between mb-[150px] relative z-[2] ${isReversed ? "flex-row-reverse" : ""} max-[900px]:flex-col max-[900px]:items-start max-[900px]:pl-[60px]`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: 0.1 }}
    >
      <div
        className={`w-[45%] text-center select-none max-[900px]:w-full max-[900px]:text-left max-[900px]:mb-5 arsenal-step-num ${isInView ? "active-glow" : ""}`}
        style={{ fontSize: "clamp(8rem, 15vw, 18rem)", fontWeight: 950, lineHeight: 1, color: "transparent", WebkitTextStroke: "2px rgba(255, 94, 0, 0.3)" }}
      >
        {num}
      </div>
      <div className="w-[45%] max-[900px]:w-full">
        <motion.div
          className="relative overflow-hidden rounded-[40px] p-[50px] backdrop-blur-lg"
          style={{ background: "linear-gradient(180deg, rgba(15, 15, 18, 0.95) 0%, rgba(255, 94, 0, 0.2) 100%)", border: "1px solid rgba(255, 255, 255, 0.12)", willChange: "transform" }}
          whileHover={{ y: -10, rotateX: 2, borderColor: "#ff5e00", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="absolute inset-0 z-[-1]" style={{ backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.15) 0.5px, transparent 0.5px)", backgroundSize: "12px 12px", maskImage: "linear-gradient(to bottom, black, transparent)" }} />
          <Icon size={32} className="mb-5" style={{ color: "#ff5e00", filter: "drop-shadow(0 0 10px #ff5e00)" }} />
          <h4 className="text-[2rem] font-black mb-4 tracking-[-1px]">{title}</h4>
          <p className="text-[1.1rem] leading-relaxed m-0" style={{ color: "#d1d1d6" }}>{description}</p>
        </motion.div>
      </div>
    </motion.div>
  );
};

const ArsenalSection = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="relative w-full -mt-1" style={{ backgroundColor: "#050200", contentVisibility: "auto", containIntrinsicSize: "0 1500px" } as React.CSSProperties}>
      <h3
        className="text-center font-[950] tracking-[-3px] text-white"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", margin: "100px 0 60px" }}
      >
        {t.arsenal.title[lang]}
      </h3>

      <div className="relative max-w-[1200px] mx-auto pb-[100px]">
        <div
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] z-[1] max-[900px]:left-5 max-[900px]:translate-x-0"
          style={{ background: "linear-gradient(to bottom, transparent, #ff5e00, #ffaa00, transparent)", boxShadow: "0 0 15px #ff5e00" }}
        />
        {t.arsenal.steps.map((step, i) => (
          <StepCard key={i} index={i} icon={icons[i]} title={step.title[lang]} description={step.description[lang]} />
        ))}
      </div>
    </section>
  );
};

export default ArsenalSection;
