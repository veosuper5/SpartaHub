import { motion } from "framer-motion";
import { Infinity, Cpu, Banknote, Users, Wand2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const NOISE_STYLE = {
  backgroundImage: "repeating-conic-gradient(rgba(255,255,255,0.03) 0% 25%, transparent 0% 50%)",
  backgroundSize: "4px 4px",
  opacity: 0.12,
  mixBlendMode: "overlay" as const,
};

const IconShield = ({ icon: Icon, color }: { icon: LucideIcon; color?: string }) => (
  <div
    className="w-12 h-12 rounded-xl flex items-center justify-center"
    style={{ background: "linear-gradient(145deg, #2a2a2e, #111)", border: "1px solid rgba(255,255,255,0.15)", color: color || "#ff5e00", boxShadow: "0 5px 15px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.2)" }}
  >
    <Icon size={26} />
  </div>
);

const ScannerBar = ({ green }: { green?: boolean }) => (
  <div
    className="absolute top-0 left-0 w-full h-[3px] opacity-0 pointer-events-none z-[5] group-hover:opacity-80 group-hover:animate-[scan_1.5s_ease-in-out_infinite]"
    style={{
      background: green ? "linear-gradient(90deg, transparent, #27c93f, transparent)" : "linear-gradient(90deg, transparent, #ff5e00, transparent)",
      boxShadow: green ? "0 0 10px #27c93f" : "0 0 10px #ff5e00",
    }}
  />
);

const WhySpartaSection = () => {
  const { lang, t } = useLanguage();
  const ws = t.whySparta;

  const moduleKeys = ["unlimitedTokens", "exclusiveSystem", "uniquePrice", "eliteCommunity", "promptEngine"] as const;
  const moduleIcons: LucideIcon[] = [Infinity, Cpu, Banknote, Users, Wand2];
  const greenIndex = 2;

  return (
    <section className="w-full flex flex-col items-center -mt-1" style={{ backgroundColor: "#050200" }}>
      <motion.header
        className="mt-20 mb-10 text-center px-5"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-[clamp(2.5rem,6vw,4rem)] font-[950] tracking-[-4px] mb-3">
          {ws.title1[lang]} <span style={{ color: "#ff5e00" }}>Sparta Hub</span>{ws.title2[lang]}
        </h2>
        <p className="text-[1.1rem]" style={{ color: "#d0d0d5" }}>{ws.subtitle[lang]}</p>
      </motion.header>

      <div className="grid grid-cols-[1.5fr_1fr_1fr] max-w-[1200px] w-full px-5 gap-5 mb-[100px] max-[1024px]:grid-cols-2 max-[1024px]:auto-rows-auto max-[700px]:grid-cols-1">
        {/* Hero Module */}
        <motion.div
          className="group relative overflow-hidden rounded-[32px] p-[30px] backdrop-blur-lg flex flex-col row-span-2"
          style={{ background: "linear-gradient(135deg, rgba(255, 94, 0, 0.2), rgba(255, 60, 0, 0.05))", border: "1px solid rgba(255, 255, 255, 0.15)", boxShadow: "0 15px 30px rgba(0,0,0,0.3)", willChange: "transform" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -5, borderColor: "rgba(255, 94, 0, 0.7)", boxShadow: "0 25px 50px rgba(255, 94, 0, 0.2)" }}
        >
          <ScannerBar />
          <div className="absolute inset-0 pointer-events-none z-0" style={NOISE_STYLE} />
          <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.15) 0.5px, transparent 0.5px)", backgroundSize: "10px 10px", maskImage: "linear-gradient(to bottom, black 20%, transparent 100%)" }} />
          <div className="relative z-[2] flex flex-col justify-center items-start h-full">
            <div className="w-[120px] h-[120px] rounded-full flex items-center justify-center animate-[rotate_20s_linear_infinite]" style={{ border: "4px dashed rgba(255, 94, 0, 0.4)", boxShadow: "0 0 30px rgba(255, 94, 0, 0.2)" }}>
              <Infinity size={52} color="#fff" style={{ transform: "rotate(-45deg)", filter: "drop-shadow(0 0 10px #ff5e00)" }} />
            </div>
            <div className="text-[0.7rem] font-black uppercase px-3 py-1.5 rounded-full w-fit mt-6 mb-4" style={{ background: "rgba(39, 201, 63, 0.15)", color: "#27c93f", border: "1px solid rgba(39, 201, 63, 0.3)", boxShadow: "0 0 10px rgba(39,201,63,0.2)" }}>
              {ws.liveInfra[lang]}
            </div>
            <h3 className="text-[2.5rem] font-black leading-[0.9] mb-3" style={{ textShadow: "0 2px 5px rgba(0,0,0,0.5)" }}>{ws.modules.unlimitedTokens.title[lang]}</h3>
            <p className="text-[0.95rem] leading-relaxed m-0 font-medium" style={{ color: "#d0d0d5" }}>{ws.modules.unlimitedTokens.description[lang]}</p>
          </div>
        </motion.div>

        {/* Small Modules */}
        {moduleKeys.slice(1).map((key, i) => {
          const mod = ws.modules[key];
          const isGreen = i + 1 === greenIndex;
          const Icon = moduleIcons[i + 1];
          return (
            <motion.div
              key={key}
              className="group relative overflow-hidden rounded-[32px] p-[30px] backdrop-blur-lg flex flex-col"
              style={{
                background: isGreen
                  ? "linear-gradient(180deg, rgba(15, 20, 18, 0.9) 0%, rgba(39, 201, 63, 0.15) 100%)"
                  : "linear-gradient(180deg, rgba(20, 20, 25, 0.9) 0%, rgba(255, 94, 0, 0.5) 100%)",
                border: isGreen ? "1px solid rgba(39, 201, 63, 0.3)" : "1px solid rgba(255, 255, 255, 0.15)",
                boxShadow: "0 15px 30px rgba(0,0,0,0.3)",
                willChange: "transform",
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5, borderColor: isGreen ? "rgba(39,201,63,0.7)" : "rgba(255, 94, 0, 0.7)", boxShadow: isGreen ? "0 25px 50px rgba(39,201,63,0.15)" : "0 25px 50px rgba(255, 94, 0, 0.2)" }}
            >
              <ScannerBar green={isGreen} />
              <div className="absolute inset-0 pointer-events-none z-0" style={NOISE_STYLE} />
              <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.15) 0.5px, transparent 0.5px)", backgroundSize: "10px 10px", maskImage: "linear-gradient(to bottom, black 20%, transparent 100%)" }} />
              <div className="relative z-[2] flex flex-col h-full">
                <IconShield icon={Icon} color={isGreen ? "#27c93f" : undefined} />
                <h4 className="text-[1.2rem] font-extrabold mt-4 mb-2" style={{ textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>{mod.title[lang]}</h4>
                <p className="text-[0.95rem] leading-relaxed m-0 font-medium" style={{ color: "#d0d0d5" }}>{mod.description[lang]}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default WhySpartaSection;
