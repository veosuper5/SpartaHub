import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { ArrowLeft, Cpu, MonitorCheck, Check, ShieldCheck, Zap, ShieldPlus } from "lucide-react";

const SpartaExtension = () => {
  const { lang } = useLanguage();

  const t = {
    back: { pt: "Voltar ao Arsenal", en: "Back to Arsenal", es: "Volver al Arsenal" },
    hero: {
      line1: { pt: "PONTE DE", en: "INFRASTRUCTURE", es: "PUENTE DE" },
      line2: { pt: "INFRAESTRUTURA", en: "BRIDGE", es: "INFRAESTRUCTURA" },
      sub: {
        pt: "Desenvolvida para anular limites. A Extensão Sparta Hub conecta o seu ambiente de criação diretamente ao núcleo do nosso poder computacional.",
        en: "Developed to break limits. The Sparta Hub Extension connects your creation environment directly to the core of our computational power.",
        es: "Desarrollada para anular límites. La Extensión Sparta Hub conecta tu entorno de creación directamente al núcleo de nuestro poder computacional.",
      },
    },
    manifesto: {
      title: { pt: "O Manifesto Sparta", en: "The Sparta Manifesto", es: "El Manifiesto Sparta" },
      desc: {
        pt: "Não se trata de um simples plugin. A nossa extensão é um redirecionador de protocolos que atua na camada de rede do navegador. Ela intercepta as chamadas de API e as encaminha para a nossa infraestrutura ilimitada, garantindo que o seu fluxo de trabalho nunca seja interrompido por falta de créditos.",
        en: "This is not a simple plugin. Our extension is a protocol redirector that operates at the browser's network layer. It intercepts API calls and routes them to our unlimited infrastructure, ensuring your workflow is never interrupted by lack of credits.",
        es: "No se trata de un simple plugin. Nuestra extensión es un redireccionador de protocolos que actúa en la capa de red del navegador. Intercepta las llamadas de API y las redirige a nuestra infraestructura ilimitada, garantizando que tu flujo de trabajo nunca sea interrumpido por falta de créditos.",
      },
      badge: { pt: "Engenharia de Elite", en: "Elite Engineering", es: "Ingeniería de Élite" },
    },
    integrity: {
      title: { pt: "Integridade da Máquina", en: "Machine Integrity", es: "Integridad de la Máquina" },
      desc: {
        pt: "Segurança é o nosso código de honra. A extensão opera dentro da Sandbox do Chrome, o ambiente mais seguro da web.",
        en: "Security is our code of honor. The extension operates within Chrome's Sandbox, the safest environment on the web.",
        es: "La seguridad es nuestro código de honor. La extensión opera dentro del Sandbox de Chrome, el entorno más seguro de la web.",
      },
      items: [
        { pt: "Sem acesso a arquivos locais", en: "No access to local files", es: "Sin acceso a archivos locales" },
        { pt: "Zero execução de binários (.exe)", en: "Zero binary execution (.exe)", es: "Cero ejecución de binarios (.exe)" },
        { pt: "Código 100% transparente", en: "100% transparent code", es: "Código 100% transparente" },
      ],
    },
    security: {
      title: { pt: "Blindagem de Sistema", en: "System Armor", es: "Blindaje de Sistema" },
      desc: {
        pt: "Quebramos as barreiras sem comprometer a sua conta. O Sparta Hub foi testado exaustivamente para garantir estabilidade militar.",
        en: "We break barriers without compromising your account. Sparta Hub was exhaustively tested to guarantee military stability.",
        es: "Rompemos las barreras sin comprometer tu cuenta. Sparta Hub fue probado exhaustivamente para garantizar estabilidad militar.",
      },
      cards: [
        {
          title: { pt: "Risco Zero de Ban", en: "Zero Ban Risk", es: "Riesgo Cero de Ban" },
          desc: {
            pt: "Utilizamos protocolos padrão de comunicação. Para os servidores, você é um utilizador legítimo.",
            en: "We use standard communication protocols. To the servers, you are a legitimate user.",
            es: "Utilizamos protocolos estándar de comunicación. Para los servidores, eres un usuario legítimo.",
          },
        },
        {
          title: { pt: "Estabilidade 99.9%", en: "99.9% Stability", es: "Estabilidad 99.9%" },
          desc: {
            pt: "Redundância global. Se uma ponte cai, outra assume instantaneamente.",
            en: "Global redundancy. If one bridge falls, another takes over instantly.",
            es: "Redundancia global. Si un puente cae, otro asume instantáneamente.",
          },
        },
      ],
    },
    install: {
      title: { pt: "Protocolo de Instalação", en: "Installation Protocol", es: "Protocolo de Instalación" },
      desc: {
        pt: "Em menos de 120 segundos, o seu arsenal estará ativo e pronto para combate.",
        en: "In less than 120 seconds, your arsenal will be active and ready for combat.",
        es: "En menos de 120 segundos, tu arsenal estará activo y listo para el combate.",
      },
      badge: { pt: "Ativação Imediata", en: "Immediate Activation", es: "Activación Inmediata" },
      steps: [
        { pt: "Descarregar o Manifesto Sparta", en: "Download the Sparta Manifesto", es: "Descargar el Manifiesto Sparta" },
        { pt: "Ativar Modo Programador no Chrome", en: "Enable Developer Mode in Chrome", es: "Activar Modo Desarrollador en Chrome" },
        { pt: "Carregar Extensão e Inserir Token", en: "Load Extension and Insert Token", es: "Cargar Extensión e Insertar Token" },
      ],
    },
    footer: {
      title: { pt: "PRONTO PARA O PODER INFINITO?", en: "READY FOR INFINITE POWER?", es: "¿LISTO PARA EL PODER INFINITO?" },
      sub: {
        pt: "A ponte está pronta. O arsenal aguarda o seu comando.",
        en: "The bridge is ready. The arsenal awaits your command.",
        es: "El puente está listo. El arsenal espera tu comando.",
      },
      cta: { pt: "Obter Extensão Agora", en: "Get Extension Now", es: "Obtener Extensión Ahora" },
      back: { pt: "Voltar ao Arsenal", en: "Back to Arsenal", es: "Volver al Arsenal" },
    },
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ background: "#010101", color: "#fff", fontFamily: "'Inter', sans-serif" }}>
      {/* Noise */}
      <div className="fixed inset-0 z-[1] opacity-[0.06] pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
      {/* Ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-screen h-screen z-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 30%, rgba(255,94,0,0.08) 0%, transparent 60%)" }} />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-[100] px-5 md:px-10 py-5 flex justify-between items-center backdrop-blur-[20px]" style={{ background: "rgba(0,0,0,0.4)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 no-underline font-bold text-[0.85rem] uppercase tracking-[1px] px-5 py-2.5 rounded-full backdrop-blur-[10px] transition-all duration-300 hover:-translate-x-1"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#a0a0a5" }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,94,0,0.1)"; e.currentTarget.style.borderColor = "#ff5e00"; e.currentTarget.style.color = "#fff"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#a0a0a5"; }}
        >
          <ArrowLeft size={18} />
          {t.back[lang]}
        </Link>
      </nav>

      {/* Hero */}
      <header className="pt-40 pb-16 px-6 text-center relative z-10">
        <h1 className="text-[clamp(2.5rem,8vw,6.5rem)] font-[950] tracking-[-6px] m-0 leading-[0.82]">
          {t.hero.line1[lang]}{" "}
          <span className="relative inline-block" style={{ color: "#ff5e00", textShadow: "0 0 40px rgba(255,94,0,0.4)" }}>
            {t.hero.line2[lang]}
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[110%] h-10 z-[-1] pointer-events-none opacity-90" style={{ background: "radial-gradient(ellipse at center, rgba(255,94,0,0.4) 0%, transparent 75%)", filter: "blur(18px)" }} />
          </span>
        </h1>
        <p className="max-w-[700px] mx-auto mt-10 text-[1.3rem] font-medium leading-relaxed" style={{ color: "#a0a0a5" }}>
          {t.hero.sub[lang]}
        </p>
      </header>

      {/* Bento Grid */}
      <main className="max-w-[1200px] mx-auto mb-28 px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">

        {/* Manifesto - wide */}
        <BentoCard className="md:col-span-2">
          <IconBox><Cpu size={32} /></IconBox>
          <h2 className="text-[1.8rem] font-[850] m-0 mb-4 tracking-[-1.5px] leading-[1.1]">{t.manifesto.title[lang]}</h2>
          <p className="m-0 text-[1.1rem] leading-relaxed" style={{ color: "#a0a0a5" }}>{t.manifesto.desc[lang]}</p>
          <PillBadge>{t.manifesto.badge[lang]}</PillBadge>
        </BentoCard>

        {/* Integrity - tall */}
        <BentoCard className="md:row-span-2" style={{ background: "radial-gradient(circle at 50% 100%, rgba(0,136,255,0.15) 0%, rgba(15,15,18,0.95) 70%)" }}>
          <IconBox style={{ color: "#0088ff" }}><MonitorCheck size={32} /></IconBox>
          <h2 className="text-[1.8rem] font-[850] m-0 mb-4 tracking-[-1.5px] leading-[1.1]">{t.integrity.title[lang]}</h2>
          <p className="m-0 text-[1.1rem] leading-relaxed" style={{ color: "#a0a0a5" }}>{t.integrity.desc[lang]}</p>
          <ul className="mt-6 p-0 list-none flex flex-col gap-4" style={{ color: "#a0a0a5" }}>
            {t.integrity.items.map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <Check size={18} style={{ color: "#0088ff" }} />
                {item[lang]}
              </li>
            ))}
          </ul>
        </BentoCard>

        {/* Security - wide */}
        <BentoCard className="md:col-span-2">
          <h2 className="text-[1.8rem] font-[850] m-0 mb-4 tracking-[-1.5px] leading-[1.1]">{t.security.title[lang]}</h2>
          <p className="m-0 text-[1.1rem] leading-relaxed" style={{ color: "#a0a0a5" }}>{t.security.desc[lang]}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-10">
            {t.security.cards.map((card, i) => (
              <div key={i} className="p-6 rounded-3xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" }}>
                {i === 0 ? <ShieldCheck size={24} className="mb-3" style={{ color: "#27c93f" }} /> : <Zap size={24} className="mb-3" style={{ color: "#27c93f" }} />}
                <h4 className="m-0 mb-2 font-extrabold text-[1.1rem]">{card.title[lang]}</h4>
                <p className="m-0 text-[0.9rem]" style={{ color: "#a0a0a5" }}>{card.desc[lang]}</p>
              </div>
            ))}
          </div>
        </BentoCard>

        {/* Installation - full */}
        <BentoCard className="md:col-span-2 lg:col-span-3">
          <div className="flex flex-col lg:flex-row justify-between gap-10">
            <div className="flex-1 min-w-[300px]">
              <h2 className="text-[1.8rem] font-[850] m-0 mb-4 tracking-[-1.5px] leading-[1.1]">{t.install.title[lang]}</h2>
              <p className="m-0 text-[1.1rem] leading-relaxed" style={{ color: "#a0a0a5" }}>{t.install.desc[lang]}</p>
              <PillBadge style={{ borderColor: "#ff5e00", color: "#ff5e00" }}>{t.install.badge[lang]}</PillBadge>
            </div>
            <div className="flex-1 min-w-[300px]">
              {t.install.steps.map((step, i) => (
                <div key={i} className={`flex items-center gap-8 py-6 ${i < t.install.steps.length - 1 ? "border-b" : ""}`} style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <span className="text-[2.5rem] font-[950] opacity-20" style={{ color: "#ff5e00" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-bold text-[1.2rem] tracking-[-0.5px]">{step[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        </BentoCard>
      </main>

      {/* Footer CTA */}
      <section className="py-28 px-6 text-center flex flex-col items-center" style={{ background: "radial-gradient(circle at 50% 100%, rgba(255,94,0,0.15) 0%, transparent 60%)" }}>
        <h2 className="text-[2.8rem] max-md:text-[2rem] font-[950] mb-3 tracking-[-2px]">{t.footer.title[lang]}</h2>
        <p className="mb-12 text-[1.2rem]" style={{ color: "#a0a0a5" }}>{t.footer.sub[lang]}</p>
        <a
          href="#"
          className="inline-flex items-center gap-4 no-underline font-[950] text-[1.2rem] uppercase tracking-[2px] px-[72px] py-[26px] rounded-3xl transition-all duration-400 hover:-translate-y-2.5 mb-10"
          style={{ background: "linear-gradient(135deg, #ff8800, #ff4400)", color: "#000", boxShadow: "0 20px 50px rgba(255,94,0,0.4)" }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 35px 80px rgba(255,94,0,0.6)"; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 20px 50px rgba(255,94,0,0.4)"; }}
        >
          {t.footer.cta[lang]}
          <ShieldPlus size={24} />
        </a>
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 no-underline font-bold text-[0.85rem] uppercase tracking-[1px] px-5 py-2.5 rounded-full backdrop-blur-[10px] transition-all duration-300 hover:-translate-x-1"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#a0a0a5" }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,94,0,0.1)"; e.currentTarget.style.borderColor = "#ff5e00"; e.currentTarget.style.color = "#fff"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#a0a0a5"; }}
        >
          <ArrowLeft size={18} />
          {t.footer.back[lang]}
        </Link>
      </section>
    </div>
  );
};

const BentoCard = ({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => (
  <section
    className={`rounded-[40px] p-12 max-md:p-8 relative overflow-hidden flex flex-col backdrop-blur-[30px] transition-all duration-500 hover:-translate-y-2 hover:scale-[1.01] ${className}`}
    style={{
      background: "rgba(15,15,18,0.95)",
      border: "1px solid rgba(255,255,255,0.08)",
      ...style,
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,94,0,0.4)"; e.currentTarget.style.boxShadow = "0 40px 100px rgba(0,0,0,0.7)"; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = "none"; }}
  >
    {/* Dot pattern */}
    <div className="absolute inset-0 z-[-1] pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "16px 16px", maskImage: "radial-gradient(circle at center, black, transparent 95%)", WebkitMaskImage: "radial-gradient(circle at center, black, transparent 95%)" }} />
    {children}
  </section>
);

const IconBox = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div
    className="w-16 h-16 rounded-[20px] flex items-center justify-center mb-8"
    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#ff5e00", boxShadow: "inset 0 1px 1px rgba(255,255,255,0.1)", ...style }}
  >
    {children}
  </div>
);

const PillBadge = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <span
    className="inline-flex px-4 py-1.5 rounded-full text-[0.75rem] font-black uppercase tracking-[1px] w-fit mt-8"
    style={{ border: "1.5px solid #fff", color: "#fff", ...style }}
  >
    {children}
  </span>
);

export default SpartaExtension;
