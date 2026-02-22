import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Zap, BrainCircuit, Layers, Users, Headset, Crown, ShieldAlert, ChevronLeft } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const LifetimePlan = () => {
  const { lang } = useLanguage();

  const t = {
    back: { pt: "Voltar", en: "Back", es: "Volver" },
    hero: {
      line1: { pt: "LEGADO", en: "LEGACY", es: "LEGADO" },
      line2: { pt: "VITALÍCIO", en: "LIFETIME", es: "VITALICIO" },
      sub: {
        pt: "A única licença que você precisará na vida. Poder ilimitado, infraestrutura de elite e acesso eterno.",
        en: "The only license you'll ever need. Unlimited power, elite infrastructure and eternal access.",
        es: "La única licencia que necesitarás en la vida. Poder ilimitado, infraestructura de élite y acceso eterno.",
      },
    },
    cards: [
      {
        icon: Zap,
        title: { pt: "Créditos Ilimitados (24h)", en: "Unlimited Credits (24h)", es: "Créditos Ilimitados (24h)" },
        desc: { pt: "Processamento em tempo real sem qualquer restrição de tokens.", en: "Real-time processing without any token restriction.", es: "Procesamiento en tiempo real sin restricción de tokens." },
        tag: "free",
      },
      {
        icon: BrainCircuit,
        title: { pt: "IA Prompt Master", en: "AI Prompt Master", es: "IA Prompt Master" },
        desc: { pt: "Sistema inteligente de otimização de comandos integrada.", en: "Intelligent integrated command optimization system.", es: "Sistema inteligente de optimización de comandos integrada." },
        tag: "free",
      },
      {
        icon: Layers,
        title: { pt: "Projetos Infinitos", en: "Infinite Projects", es: "Proyectos Infinitos" },
        desc: { pt: "Armazenamento e gestão ilimitada de arquiteturas no hub.", en: "Unlimited storage and management of architectures in the hub.", es: "Almacenamiento y gestión ilimitada de arquitecturas en el hub." },
        tag: "free",
      },
      {
        icon: Users,
        title: { pt: "Comunidade de Desenvolvedores", en: "Developer Community", es: "Comunidad de Desarrolladores" },
        desc: { pt: "Acesso ao círculo interno dos espartanos no Discord.", en: "Access to the inner circle of Spartans on Discord.", es: "Acceso al círculo interno de los espartanos en Discord." },
        tag: "bonus",
      },
      {
        icon: Headset,
        title: { pt: "Suporte Prioritário", en: "Priority Support", es: "Soporte Prioritario" },
        desc: { pt: "Linha direta com os engenheiros do Sparta Hub.", en: "Direct line with Sparta Hub engineers.", es: "Línea directa con los ingenieros de Sparta Hub." },
        tag: "bonus",
      },
      {
        icon: Crown,
        title: { pt: "Role VIP Discord", en: "VIP Discord Role", es: "Rol VIP Discord" },
        desc: { pt: "Destaque-se na falange com status exclusivo.", en: "Stand out in the phalanx with exclusive status.", es: "Destácate en la falange con estatus exclusivo." },
        tag: "bonus",
      },
    ],
    urgency: {
      protocol: { pt: "Protocolo de Lançamento Ativo", en: "Active Launch Protocol", es: "Protocolo de Lanzamiento Activo" },
      title: { pt: "Fase Final de Recrutamento", en: "Final Recruitment Phase", es: "Fase Final de Reclutamiento" },
      desc: {
        pt: "O acesso vitalício foi desenhado apenas para a Falange Fundadora. Assim que os últimos slots forem preenchidos, o sistema de licenciamento eterno será desativado globalmente.",
        en: "Lifetime access was designed only for the Founding Phalanx. Once the last slots are filled, the eternal licensing system will be globally deactivated.",
        es: "El acceso vitalicio fue diseñado solo para la Falange Fundadora. Una vez que se llenen los últimos slots, el sistema de licenciamiento eterno será desactivado globalmente.",
      },
      slots: { pt: "97/100 Vagas Preenchidas", en: "97/100 Slots Filled", es: "97/100 Vacantes Ocupadas" },
      status: { pt: "Status: Crítico", en: "Status: Critical", es: "Estado: Crítico" },
      blink: { pt: "ÚLTIMAS 3 VAGAS DISPONÍVEIS", en: "LAST 3 SLOTS AVAILABLE", es: "ÚLTIMAS 3 VACANTES DISPONIBLES" },
    },
    cta: { pt: "Reivindicar Acesso Eterno", en: "Claim Eternal Access", es: "Reclamar Acceso Eterno" },
    backHome: { pt: "Voltar para a Página Inicial", en: "Back to Home", es: "Volver a la Página Inicial" },
    tagFree: { pt: "Grátis", en: "Free", es: "Gratis" },
    tagBonus: { pt: "Bónus", en: "Bonus", es: "Bonus" },
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ background: "#000", color: "#fff", fontFamily: "'Inter', sans-serif" }}>
      {/* Noise */}
      <div className="fixed inset-0 z-[1] opacity-5 pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-[100] px-5 py-5 flex items-center backdrop-blur-[10px]" style={{ background: "rgba(0,0,0,0.5)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Link to="/" className="flex items-center gap-2 no-underline font-semibold text-[0.9rem] transition-all duration-300 hover:-translate-x-1" style={{ color: "#888" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#ff5e00")}
          onMouseLeave={e => (e.currentTarget.style.color = "#888")}
        >
          <ArrowLeft size={18} />
          {t.back[lang]}
        </Link>
      </nav>

      {/* Hero */}
      <header className="pt-40 pb-20 px-6 text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[60vh] z-[-1]" style={{ background: "radial-gradient(circle, rgba(255,94,0,0.08) 0%, transparent 70%)" }} />
        <h1 className="text-[clamp(3rem,10vw,7rem)] font-black tracking-[-6px] m-0 leading-[0.85]">
          {t.hero.line1[lang]}{" "}
          <span className="relative inline-block" style={{ color: "#ff5e00", textShadow: "0 0 35px rgba(255,94,0,0.5)" }}>
            {t.hero.line2[lang]}
            <span className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-[110%] h-[35px] z-[-1] pointer-events-none opacity-80" style={{ background: "radial-gradient(ellipse at center, rgba(255,94,0,0.4) 0%, transparent 75%)", filter: "blur(15px)" }} />
          </span>
        </h1>
        <p className="max-w-[600px] mx-auto mt-8 text-[1.25rem] font-medium" style={{ color: "#888" }}>
          {t.hero.sub[lang]}
        </p>
      </header>

      {/* Showcase Cards */}
      <main className="max-w-[900px] mx-auto mb-24 px-6 flex flex-col gap-5">
        {t.cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              className="grid grid-cols-[80px_1fr_auto] max-md:grid-cols-1 max-md:text-center max-md:justify-items-center items-center gap-5 md:gap-0 rounded-[32px] p-10 transition-all duration-400 hover:scale-[1.01]"
              style={{ background: "#0a0a0a", border: "1px solid rgba(255,255,255,0.08)" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,94,0,0.3)"; e.currentTarget.style.background = "#0f0f12"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.background = "#0a0a0a"; }}
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#ff5e00" }}>
                <Icon size={28} />
              </div>
              <div>
                <h3 className="text-[1.4rem] font-extrabold m-0 mb-1 tracking-[-0.5px]">{card.title[lang]}</h3>
                <p className="m-0 text-[0.95rem]" style={{ color: "#888" }}>{card.desc[lang]}</p>
              </div>
              <span
                className="font-black text-[0.7rem] uppercase px-3 py-1.5 rounded-lg tracking-[1px]"
                style={card.tag === "free"
                  ? { background: "rgba(39,201,63,0.1)", color: "#27c93f" }
                  : { background: "rgba(255,255,255,0.05)", color: "#fff" }
                }
              >
                {card.tag === "free" ? t.tagFree[lang] : t.tagBonus[lang]}
              </span>
            </div>
          );
        })}

        {/* Urgency Section */}
        <section
          className="mt-20 py-16 px-10 max-md:px-5 rounded-[40px] text-center relative overflow-hidden animate-[alert-pulse_3s_infinite]"
          style={{
            background: "radial-gradient(circle at top, #1a0505 0%, #000 100%)",
            border: "2px solid #ff2222",
            boxShadow: "0 0 40px rgba(255,34,34,0.15)",
          }}
        >
          <div className="flex items-center justify-center gap-3 font-black uppercase tracking-[2px] text-[0.85rem] mb-6" style={{ color: "#ff2222" }}>
            <ShieldAlert size={18} />
            {t.urgency.protocol[lang]}
          </div>
          <h2 className="text-[2.5rem] max-md:text-[1.8rem] font-[950] mb-3 tracking-[-2px] leading-none">{t.urgency.title[lang]}</h2>
          <p className="max-w-[550px] mx-auto mb-8 text-[1.1rem] leading-relaxed" style={{ color: "#888" }}>{t.urgency.desc[lang]}</p>

          {/* Slots bar */}
          <div className="max-w-[450px] mx-auto mb-10">
            <div className="h-3 rounded-full relative overflow-hidden" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div className="absolute top-0 left-0 h-full w-[97%] rounded-full" style={{ background: "linear-gradient(90deg, #ff2222, #ff5e00)", boxShadow: "0 0 15px rgba(255,34,34,0.5)" }} />
            </div>
            <div className="flex justify-between mt-3 text-[0.75rem] font-extrabold uppercase tracking-[1px]" style={{ color: "#888" }}>
              <span>{t.urgency.slots[lang]}</span>
              <span style={{ color: "#ff2222" }}>{t.urgency.status[lang]}</span>
            </div>
          </div>

          <div
            className="inline-block font-mono font-black text-[1.4rem] max-md:text-[1rem] uppercase tracking-[2px] px-6 py-2.5 rounded-lg animate-[blinker_0.8s_steps(2,start)_infinite]"
            style={{ background: "#ff2222", color: "#fff", boxShadow: "0 0 30px rgba(255,34,34,0.4)" }}
          >
            {t.urgency.blink[lang]}
          </div>
        </section>
      </main>

      {/* Footer CTA */}
      <section className="py-24 px-6 text-center" style={{ background: "radial-gradient(circle at bottom, rgba(255,94,0,0.15) 0%, transparent 70%)" }}>
        <a
          href="#"
          className="inline-flex items-center gap-4 no-underline font-black text-[1.2rem] uppercase px-16 py-6 rounded-[20px] transition-all duration-400 hover:-translate-y-1.5"
          style={{ background: "#ff5e00", color: "#000", boxShadow: "0 20px 40px rgba(255,94,0,0.3)" }}
          onMouseEnter={e => { e.currentTarget.style.background = "#ff7722"; e.currentTarget.style.boxShadow = "0 30px 60px rgba(255,94,0,0.5)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#ff5e00"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(255,94,0,0.3)"; }}
        >
          {t.cta[lang]}
          <ArrowRight size={24} />
        </a>
        <Link to="/" className="block mt-10 no-underline font-semibold text-[0.9rem] transition-colors duration-300 hover:text-white" style={{ color: "#888" }}>
          <ChevronLeft size={16} className="inline align-middle" />
          {t.backHome[lang]}
        </Link>
      </section>

      {/* Keyframes */}
      <style>{`
        @keyframes alert-pulse {
          0%, 100% { border-color: rgba(255,34,34,0.3); box-shadow: 0 0 20px rgba(255,34,34,0.1); }
          50% { border-color: rgba(255,34,34,0.8); box-shadow: 0 0 50px rgba(255,34,34,0.25); }
        }
        @keyframes blinker {
          to { opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default LifetimePlan;
