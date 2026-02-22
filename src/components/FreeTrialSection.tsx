import { useLanguage } from "@/contexts/LanguageContext";
import { Zap, Check } from "lucide-react";

// Lightweight noise pattern - uses repeating-conic-gradient instead of heavy SVG feTurbulence
const NOISE_STYLE = {
  backgroundImage: "repeating-conic-gradient(rgba(255,255,255,0.03) 0% 25%, transparent 0% 50%)",
  backgroundSize: "4px 4px",
  opacity: 0.15,
  mixBlendMode: "overlay" as const,
};

const texts = {
  heading1: { pt: "Teste", en: "Try it", es: "Prueba" },
  heading2: { pt: "Gratuitamente", en: "For Free", es: "Gratis" },
  desc1: { pt: "Teste gratuitamente nossa extensão por", en: "Try our extension for free for", es: "Prueba nuestra extensión gratis por" },
  emphasis: { pt: "3 horas", en: "3 hours", es: "3 horas" },
  desc2: { pt: "de forma ilimitada.", en: "with unlimited access.", es: "de forma ilimitada." },
  cta: { pt: "Começar Agora", en: "Start Now", es: "Empezar Ahora" },
  trust1: { pt: "Ilimitado", en: "Unlimited", es: "Ilimitado" },
  trust2: { pt: "180 min", en: "180 min", es: "180 min" },
  trust3: { pt: "Zero Cartão", en: "No Card", es: "Sin Tarjeta" },
};

const FreeTrialSection = () => {
  const { lang } = useLanguage();

  return (
    <section className="w-full flex justify-center items-center px-5 -mt-10">
      <div className="relative w-full max-w-[1000px]">
        <div
          className="relative rounded-[32px] overflow-hidden flex flex-col items-center text-center"
          style={{
            background: "radial-gradient(circle at 50% 105%, rgba(255,94,0,0.5) 0%, rgba(10,10,12,1) 75%)",
            border: "1px solid rgba(255,255,255,0.05)",
            padding: "50px 40px",
            backdropFilter: "blur(16px)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
            willChange: "transform",
          }}
        >
          {/* Dot grid */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
              maskImage: "radial-gradient(circle at center, black, transparent 95%)",
              WebkitMaskImage: "radial-gradient(circle at center, black, transparent 95%)",
              zIndex: 0,
            }}
          />
          {/* Lightweight noise overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ ...NOISE_STYLE, zIndex: 0 }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-[950] tracking-[-3px] leading-none mb-4">
              {texts.heading1[lang]}{" "}
              <span style={{ color: "#ff5e00", filter: "drop-shadow(0 0 20px rgba(255,94,0,0.4))" }}>
                {texts.heading2[lang]}
              </span>
            </h2>

            <p className="text-[1.15rem] max-w-[600px] leading-[1.4] mb-8" style={{ color: "#808085" }}>
              {texts.desc1[lang]}{" "}
              <span className="font-extrabold border-b-2" style={{ color: "#fff", borderColor: "#ff5e00" }}>
                {texts.emphasis[lang]}
              </span>{" "}
              {texts.desc2[lang]}
            </p>

            <button
              className="group relative border-none bg-transparent p-0 cursor-pointer rounded-full isolate transition-all active:scale-[0.96]"
              style={{ fontFamily: "inherit" }}
            >
              <div
                className="flex items-center gap-3 px-12 py-[18px] font-black text-[1rem] uppercase tracking-[1.5px] rounded-full transition-all duration-400"
                style={{
                  background: "linear-gradient(135deg, #ff8800, #ff4400)",
                  color: "#000",
                  boxShadow: "0 10px 30px rgba(255,94,0,0.4)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 15px 40px rgba(255,94,0,0.6)";
                  e.currentTarget.style.background = "linear-gradient(135deg, #ffaa00, #ff5e00)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(255,94,0,0.4)";
                  e.currentTarget.style.background = "linear-gradient(135deg, #ff8800, #ff4400)";
                }}
              >
                {texts.cta[lang]}
                <Zap size={20} fill="currentColor" />
              </div>
            </button>

            <div className="mt-8 flex flex-wrap justify-center gap-8 max-sm:flex-col max-sm:items-center max-sm:gap-3">
              {[texts.trust1, texts.trust2, texts.trust3].map((t, i) => (
                <div key={i} className="flex items-center gap-2 text-[0.85rem] font-bold opacity-70" style={{ color: "#808085" }}>
                  <Check size={16} style={{ color: "#ff5e00" }} />
                  {t[lang]}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeTrialSection;
