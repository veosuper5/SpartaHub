import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, MonitorCheck, Zap, CheckCircle2, PlayCircle, ShieldPlus } from "lucide-react";

const Documentation = () => {
  const { lang } = useLanguage();

  const t = {
    back: { pt: "Voltar ao Hub", en: "Back to Hub", es: "Volver al Hub" },
    hero: {
      line1: { pt: "COMO", en: "HOW IT", es: "CÓMO" },
      line2: { pt: "FUNCIONA", en: "WORKS", es: "FUNCIONA" },
      sub: {
        pt: "A tecnologia que anula limites. Entenda o protocolo de ativação do Sparta Hub e como liberamos o seu potencial criativo sem consumo de créditos.",
        en: "The technology that breaks limits. Understand the Sparta Hub activation protocol and how we unleash your creative potential without consuming credits.",
        es: "La tecnología que anula límites. Entiende el protocolo de activación de Sparta Hub y cómo liberamos tu potencial creativo sin consumo de créditos.",
      },
    },
    install: {
      title: { pt: "Protocolo de Instalação", en: "Installation Protocol", es: "Protocolo de Instalación" },
      sub: { pt: "Ative o seu arsenal em menos de 2 minutos com 4 passos simples.", en: "Activate your arsenal in less than 2 minutes with 4 simple steps.", es: "Activa tu arsenal en menos de 2 minutos con 4 pasos simples." },
      steps: [
        {
          title: { pt: "Abra seu Projeto", en: "Open your Project", es: "Abre tu Proyecto" },
          desc: { pt: "Aceda ao Lovable.dev e abra o projeto que deseja editar ou finalizar. O Sparta Hub irá conectar-se automaticamente a este ambiente.", en: "Go to Lovable.dev and open the project you want to edit or finish. Sparta Hub will automatically connect to this environment.", es: "Accede a Lovable.dev y abre el proyecto que deseas editar o finalizar. Sparta Hub se conectará automáticamente a este entorno." },
        },
        {
          title: { pt: "Ative o Manifesto", en: "Activate the Manifesto", es: "Activa el Manifiesto" },
          desc: { pt: "No navegador Chrome, aceda às extensões e ative o \"Modo Programador\". Carregue a pasta da Extensão Sparta Hub que recebeu após o recrutamento.", en: "In the Chrome browser, go to extensions and enable \"Developer Mode\". Load the Sparta Hub Extension folder you received after recruitment.", es: "En el navegador Chrome, accede a las extensiones y activa el \"Modo Desarrollador\". Carga la carpeta de la Extensión Sparta Hub que recibiste tras el reclutamiento." },
        },
        {
          title: { pt: "Insira o Token", en: "Insert the Token", es: "Inserta el Token" },
          desc: { pt: "Introduza o seu código único de acesso na interface da extensão. Este token garante a sua conexão anónima e segura à nossa infraestrutura.", en: "Enter your unique access code in the extension interface. This token ensures your anonymous and secure connection to our infrastructure.", es: "Introduce tu código único de acceso en la interfaz de la extensión. Este token garantiza tu conexión anónima y segura a nuestra infraestructura." },
        },
        {
          title: { pt: "Criação Infinita", en: "Infinite Creation", es: "Creación Infinita" },
          desc: { pt: "Pronto! O indicador de créditos deixará de descer. Cada prompt enviado será processado pela nossa rede, mantendo o seu saldo intacto.", en: "Done! The credit indicator will stop going down. Every prompt sent will be processed by our network, keeping your balance intact.", es: "¡Listo! El indicador de créditos dejará de bajar. Cada prompt enviado será procesado por nuestra red, manteniendo tu saldo intacto." },
        },
      ],
    },
    security: {
      title: { pt: "Blindagem Sparta", en: "Sparta Shield", es: "Blindaje Sparta" },
      sub: { pt: "Segurança técnica absoluta para o seu hardware e para a sua conta.", en: "Absolute technical security for your hardware and your account.", es: "Seguridad técnica absoluta para tu hardware y tu cuenta." },
      cards: [
        {
          icon: "shield",
          title: { pt: "Risco Zero de Ban", en: "Zero Ban Risk", es: "Riesgo Cero de Ban" },
          desc: { pt: "Diferente de bots automáticos, operamos via redirecionamento de requisições nativas. Para o sistema, você é um utilizador real e legítimo.", en: "Unlike automated bots, we operate via native request redirection. To the system, you are a real and legitimate user.", es: "A diferencia de bots automáticos, operamos vía redirección de solicitudes nativas. Para el sistema, eres un usuario real y legítimo." },
        },
        {
          icon: "monitor",
          title: { pt: "Sandbox Isolada", en: "Isolated Sandbox", es: "Sandbox Aislada" },
          desc: { pt: "A extensão corre num ambiente isolado do navegador. Não acedemos a ficheiros, passwords ou dados do sistema. Integridade 100% garantida.", en: "The extension runs in an isolated browser environment. We don't access files, passwords or system data. 100% integrity guaranteed.", es: "La extensión corre en un entorno aislado del navegador. No accedemos a archivos, contraseñas o datos del sistema. Integridad 100% garantizada." },
        },
        {
          icon: "zap",
          title: { pt: "Estabilidade 24/7", en: "24/7 Stability", es: "Estabilidad 24/7" },
          desc: { pt: "Rede de servidores redundantes. Se uma rota falha, o tráfego é desviado instantaneamente para garantir que o seu código nunca pare.", en: "Redundant server network. If a route fails, traffic is instantly rerouted to ensure your code never stops.", es: "Red de servidores redundantes. Si una ruta falla, el tráfico se desvía instantáneamente para garantizar que tu código nunca pare." },
        },
      ],
    },
    features: {
      title: { pt: "O Arsenal em Ação", en: "The Arsenal in Action", es: "El Arsenal en Acción" },
      sub: { pt: "Mais do que apenas créditos, entregamos inteligência adicional ao seu fluxo de trabalho.", en: "More than just credits, we deliver additional intelligence to your workflow.", es: "Más que solo créditos, entregamos inteligencia adicional a tu flujo de trabajo." },
      items: [
        {
          title: { pt: "Chat Infinito", en: "Infinite Chat", es: "Chat Infinito" },
          desc: { pt: "Converse com a IA sem limites de mensagens ou janelas de contexto restritas.", en: "Chat with AI without message limits or restricted context windows.", es: "Conversa con la IA sin límites de mensajes o ventanas de contexto restringidas." },
        },
        {
          title: { pt: "Anexação de Ficheiros", en: "File Attachment", es: "Adjunción de Archivos" },
          desc: { pt: "Suba documentações e ficheiros inteiros para contextualização profunda sem erros.", en: "Upload entire documentation and files for deep contextualization without errors.", es: "Sube documentaciones y archivos enteros para contextualización profunda sin errores." },
        },
        {
          title: { pt: "Melhoria via IA (Prompt Master)", en: "AI Enhancement (Prompt Master)", es: "Mejora vía IA (Prompt Master)" },
          desc: { pt: "Ferramenta nativa para refinar os seus comandos antes de enviar, garantindo código perfeito.", en: "Native tool to refine your commands before sending, ensuring perfect code.", es: "Herramienta nativa para refinar tus comandos antes de enviar, garantizando código perfecto." },
        },
      ],
      demo: { pt: "Ver Demonstração Real", en: "Watch Real Demo", es: "Ver Demostración Real" },
    },
    footer: {
      title: { pt: "REIVINDIQUE O SEU LUGAR", en: "CLAIM YOUR SPOT", es: "RECLAMA TU LUGAR" },
      sub: { pt: "Escolha o seu plano e ative a sua licença Sparta agora.", en: "Choose your plan and activate your Sparta license now.", es: "Elige tu plan y activa tu licencia Sparta ahora." },
      cta: { pt: "Garantir Acesso", en: "Secure Access", es: "Garantizar Acceso" },
      back: { pt: "Voltar ao Hub", en: "Back to Hub", es: "Volver al Hub" },
    },
  };

  const securityIcons = [ShieldCheck, MonitorCheck, Zap];

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ background: "#010101", color: "#fff", fontFamily: "'Inter', sans-serif" }}>
      {/* Noise */}
      <div className="fixed inset-0 z-[1] opacity-[0.06] pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-screen h-screen z-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 20%, rgba(255,94,0,0.08) 0%, transparent 60%)" }} />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-[100] px-5 md:px-10 py-5 flex justify-between items-center backdrop-blur-[20px]" style={{ background: "rgba(0,0,0,0.4)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Link to="/" className="inline-flex items-center gap-2.5 no-underline font-bold text-[0.85rem] uppercase tracking-[1px] px-6 py-2.5 rounded-full backdrop-blur-[10px] transition-all duration-300 hover:-translate-x-1" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#a0a0a5" }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,94,0,0.1)"; e.currentTarget.style.borderColor = "#ff5e00"; e.currentTarget.style.color = "#fff"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#a0a0a5"; }}
        >
          <ArrowLeft size={18} />
          {t.back[lang]}
        </Link>
      </nav>

      {/* Hero */}
      <header className="pt-[180px] pb-20 px-6 text-center relative z-10">
        <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-[950] tracking-[-6px] m-0 leading-[0.82] uppercase">
          {t.hero.line1[lang]}{" "}
          <span className="relative inline-block" style={{ color: "#ff5e00", textShadow: "0 0 40px rgba(255,94,0,0.4)" }}>
            {t.hero.line2[lang]}
            <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-[110%] h-10 z-[-1] pointer-events-none opacity-90" style={{ background: "radial-gradient(ellipse at center, rgba(255,94,0,0.4) 0%, transparent 75%)", filter: "blur(20px)" }} />
          </span>
        </h1>
        <p className="max-w-[750px] mx-auto mt-10 text-[1.4rem] font-medium leading-relaxed" style={{ color: "#a0a0a5" }}>
          {t.hero.sub[lang]}
        </p>
      </header>

      <main className="max-w-[1200px] mx-auto mb-28 px-6 flex flex-col gap-20 relative z-10">

        {/* Installation Steps */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-[2.5rem] font-black tracking-[-2px] mb-3">{t.install.title[lang]}</h2>
            <p style={{ color: "#a0a0a5" }} className="text-[1.1rem]">{t.install.sub[lang]}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.install.steps.map((step, i) => (
              <GlassCard key={i} className="p-10 flex flex-col gap-5 transition-all duration-400 hover:-translate-y-1.5 hover:!border-[#ff5e00]">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-[1.2rem]" style={{ background: "rgba(255,94,0,0.1)", border: "1px solid rgba(255,94,0,0.3)", color: "#ff5e00" }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-[1.5rem] font-[850] m-0 tracking-[-0.5px]">{step.title[lang]}</h3>
                <p className="m-0 text-[1rem] leading-relaxed" style={{ color: "#a0a0a5" }}>{step.desc[lang]}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Security */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-[2.5rem] font-black tracking-[-2px] mb-3">{t.security.title[lang]}</h2>
            <p style={{ color: "#a0a0a5" }} className="text-[1.1rem]">{t.security.sub[lang]}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.security.cards.map((card, i) => {
              const Icon = securityIcons[i];
              return (
                <GlassCard key={i} className="p-8 text-left transition-all duration-400 hover:!border-[rgba(255,255,255,0.2)]">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: i === 1 ? "#0088ff" : "#ff5e00" }}>
                    <Icon size={24} />
                  </div>
                  <h4 className="text-[1.3rem] font-extrabold m-0 mb-3">{card.title[lang]}</h4>
                  <p className="m-0 text-[0.95rem]" style={{ color: "#a0a0a5" }}>{card.desc[lang]}</p>
                </GlassCard>
              );
            })}
          </div>
        </section>

        {/* Features */}
        <GlassCard className="p-[60px] max-md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-center">
          <div>
            <h2 className="text-[2rem] font-[850] m-0 mb-4 tracking-[-1.5px]">{t.features.title[lang]}</h2>
            <p className="mb-8 text-[1.05rem]" style={{ color: "#a0a0a5" }}>{t.features.sub[lang]}</p>
            <ul className="list-none p-0 m-0 flex flex-col gap-5">
              {t.features.items.map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <CheckCircle2 size={20} className="mt-1 flex-shrink-0" style={{ color: "#27c93f" }} />
                  <div>
                    <strong className="block text-[1.1rem] mb-1">{item.title[lang]}</strong>
                    <span className="text-[0.95rem]" style={{ color: "#a0a0a5" }}>{item.desc[lang]}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl h-[300px] flex items-center justify-center relative" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="absolute top-[20%] w-[80%] h-2.5 rounded-full opacity-30" style={{ background: "#ff5e00", filter: "blur(40px)" }} />
            <PlayCircle size={64} style={{ color: "#ff5e00" }} className="cursor-pointer transition-transform duration-300 hover:scale-110" />
            <span className="absolute bottom-8 font-bold text-[0.8rem] uppercase" style={{ color: "#a0a0a5" }}>{t.features.demo[lang]}</span>
          </div>
        </GlassCard>
      </main>

      {/* Footer CTA */}
      <section className="py-28 px-6 text-center flex flex-col items-center" style={{ background: "radial-gradient(circle at 50% 100%, rgba(255,94,0,0.15) 0%, transparent 60%)" }}>
        <h2 className="text-[2.8rem] max-md:text-[2rem] font-[950] mb-3 tracking-[-2px]">{t.footer.title[lang]}</h2>
        <p className="mb-12 text-[1.2rem]" style={{ color: "#a0a0a5" }}>{t.footer.sub[lang]}</p>
        <a href="#" className="inline-flex items-center gap-4 no-underline font-[950] text-[1.2rem] uppercase tracking-[2px] px-16 py-6 rounded-[20px] transition-all duration-400 hover:-translate-y-2.5 mb-10"
          style={{ background: "linear-gradient(135deg, #ff8800, #ff4400)", color: "#000", boxShadow: "0 20px 50px rgba(255,94,0,0.4)" }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 35px 80px rgba(255,94,0,0.6)"; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 20px 50px rgba(255,94,0,0.4)"; }}
        >
          {t.footer.cta[lang]}
          <ShieldPlus size={24} />
        </a>
        <Link to="/" className="inline-flex items-center gap-2.5 no-underline font-bold text-[0.85rem] uppercase tracking-[1px] px-5 py-2.5 rounded-full backdrop-blur-[10px] transition-all duration-300 hover:-translate-x-1"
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

const GlassCard = ({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => (
  <div
    className={`rounded-[40px] relative overflow-hidden backdrop-blur-[30px] ${className}`}
    style={{ background: "rgba(15,15,18,0.95)", border: "1px solid rgba(255,255,255,0.08)", ...style }}
  >
    <div className="absolute inset-0 z-[-1] pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
    {children}
  </div>
);

export default Documentation;
