import { Link } from "react-router-dom";
import { ArrowLeft, MessageSquare, Shield, ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

const texts = {
  back: { pt: "Voltar ao Arsenal", en: "Back to Arsenal", es: "Volver al Arsenal" },
  heroTitle1: { pt: "SUPORTE DE", en: "ELITE", es: "SOPORTE DE" },
  heroTitle2: { pt: "ELITE", en: "SUPPORT", es: "ÉLITE" },
  heroDesc: {
    pt: "Um espartano nunca luta sozinho. Toda a comunicação e auxílio técnico são realizados exclusivamente através da nossa base de comando no Discord.",
    en: "A Spartan never fights alone. All communication and technical support are handled exclusively through our Discord command base.",
    es: "Un espartano nunca lucha solo. Toda la comunicación y asistencia técnica se realizan exclusivamente a través de nuestra base de comando en Discord.",
  },
  cardTitle: { pt: "Falange Sparta", en: "Sparta Phalanx", es: "Falange Sparta" },
  cardDesc: {
    pt: "O Discord é o nosso quartel-general. Lá encontrará suporte direto dos generais, troca de prompts estratégicos e resolução de problemas em tempo real.",
    en: "Discord is our headquarters. There you'll find direct support from generals, strategic prompt exchange, and real-time problem solving.",
    es: "Discord es nuestro cuartel general. Allí encontrarás soporte directo de los generales, intercambio de prompts estratégicos y resolución de problemas en tiempo real.",
  },
  cardCta: { pt: "Falar com Leonidas", en: "Talk to Leonidas", es: "Hablar con Leonidas" },
  faqTitle: { pt: "Dúvidas Frequentes", en: "Frequently Asked Questions", es: "Preguntas Frecuentes" },
  faqs: [
    {
      q: { pt: "Como recebo o meu token de acesso?", en: "How do I receive my access token?", es: "¿Cómo recibo mi token de acceso?" },
      a: {
        pt: "O seu token é gerado automaticamente no Discord imediatamente após a confirmação do pagamento. O processo é 100% anónimo — não solicitamos e-mail, nome ou qualquer dado pessoal para a entrega do seu acesso.",
        en: "Your token is automatically generated on Discord immediately after payment confirmation. The process is 100% anonymous — we don't request email, name, or any personal data to deliver your access.",
        es: "Tu token se genera automáticamente en Discord inmediatamente después de la confirmación del pago. El proceso es 100% anónimo — no solicitamos correo, nombre ni ningún dato personal para la entrega de tu acceso.",
      },
    },
    {
      q: { pt: "A extensão funciona em qualquer navegador?", en: "Does the extension work on any browser?", es: "¿La extensión funciona en cualquier navegador?" },
      a: {
        pt: "A Extensão Sparta Hub foi otimizada para o Google Chrome. Também é compatível com navegadores baseados em Chromium, como Brave e Microsoft Edge.",
        en: "The Sparta Hub Extension was optimized for Google Chrome. It is also compatible with Chromium-based browsers like Brave and Microsoft Edge.",
        es: "La Extensión Sparta Hub fue optimizada para Google Chrome. También es compatible con navegadores basados en Chromium, como Brave y Microsoft Edge.",
      },
    },
    {
      q: { pt: "O que acontece se eu perder o meu código vitalício?", en: "What happens if I lose my lifetime code?", es: "¿Qué sucede si pierdo mi código vitalicio?" },
      a: {
        pt: "Como operamos sob anonimato, guarde o seu código. Se o perder, precisará de contactar os generais no Discord com o seu comprovativo para recuperação de acesso.",
        en: "Since we operate anonymously, keep your code safe. If you lose it, you'll need to contact the generals on Discord with your proof of purchase for access recovery.",
        es: "Como operamos bajo anonimato, guarda tu código. Si lo pierdes, necesitarás contactar a los generales en Discord con tu comprobante para la recuperación de acceso.",
      },
    },
    {
      q: { pt: "O Sparta Hub é atualizado com frequência?", en: "Is Sparta Hub updated frequently?", es: "¿Sparta Hub se actualiza con frecuencia?" },
      a: {
        pt: "Sim. A nossa infraestrutura é monitorizada 24/7. Sempre que houver mudanças críticas, os patches são anunciados no canal #atualizacoes do Discord.",
        en: "Yes. Our infrastructure is monitored 24/7. Whenever there are critical changes, patches are announced on the #updates channel on Discord.",
        es: "Sí. Nuestra infraestructura se monitoriza 24/7. Siempre que haya cambios críticos, los parches se anuncian en el canal #actualizaciones de Discord.",
      },
    },
  ],
  footerTitle: { pt: "PRECISA DE AJUDA AGORA?", en: "NEED HELP NOW?", es: "¿NECESITAS AYUDA AHORA?" },
  footerBack: { pt: "Voltar ao Início", en: "Back to Home", es: "Volver al Inicio" },
};

const noiseUrl = "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-3xl p-8 mb-4 cursor-pointer transition-all duration-300 hover:border-white/10"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex justify-between items-center font-extrabold text-lg tracking-tight">
        {q}
        <ChevronDown
          size={20}
          className="transition-transform duration-300 flex-shrink-0 ml-4"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            color: open ? "#ff5e00" : "#a0a0a5",
          }}
        />
      </div>
      {open && (
        <p className="mt-5 text-base leading-relaxed" style={{ color: "#a0a0a5" }}>
          {a}
        </p>
      )}
    </div>
  );
};

const Support = () => {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ backgroundColor: "#010101", color: "#fff", fontFamily: "'Inter', sans-serif" }}>
      {/* Noise */}
      <div className="fixed inset-0 z-[1] opacity-[0.06] pointer-events-none" style={{ backgroundImage: `url("${noiseUrl}")` }} />
      {/* Ambient glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-screen h-screen z-0 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 0%, rgba(255,94,0,0.15) 0%, transparent 50%), radial-gradient(circle at 50% -10%, rgba(255,94,0,0.1) 0%, transparent 70%)" }}
      />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-[100] px-10 py-5 flex items-center backdrop-blur-[20px]" style={{ background: "rgba(0,0,0,0.4)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Link to="/" className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full font-bold text-sm uppercase tracking-wider no-underline transition-all duration-300 hover:-translate-x-1" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#a0a0a5" }}>
          <ArrowLeft size={18} />
          {texts.back[lang]}
        </Link>
      </nav>

      {/* Hero */}
      <header className="pt-40 pb-20 text-center max-w-[1200px] mx-auto px-6 relative z-10">
        <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-[950] tracking-[-5px] leading-[0.85] uppercase m-0">
          {texts.heroTitle1[lang]}{" "}
          <span className="relative inline-block" style={{ color: "#ff5e00", textShadow: "0 0 40px rgba(255,94,0,0.4)" }}>
            {texts.heroTitle2[lang]}
            <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-[110%] h-10 pointer-events-none z-[-1]" style={{ background: "radial-gradient(ellipse at center, rgba(255,94,0,0.4) 0%, transparent 75%)", filter: "blur(20px)", opacity: 0.9 }} />
          </span>
        </h1>
        <p className="max-w-[700px] mx-auto mt-8 text-xl font-medium leading-relaxed" style={{ color: "#a0a0a5" }}>
          {texts.heroDesc[lang]}
        </p>
      </header>

      {/* Contact Card */}
      <section className="max-w-[800px] mx-auto mb-24 px-6 relative z-10">
        <div
          className="relative rounded-[40px] p-14 flex flex-col items-center text-center gap-6 overflow-hidden transition-all duration-500 hover:-translate-y-2"
          style={{
            background: "rgba(15,15,18,0.95)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(30px)",
            boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
          }}
        >
          <div className="absolute inset-0 z-[-1] pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-3" style={{ background: "rgba(88,101,242,0.1)", border: "1px solid rgba(88,101,242,0.2)", color: "#5865f2" }}>
            <MessageSquare size={40} />
          </div>
          <h2 className="text-[2.5rem] font-[900] tracking-tight m-0">{texts.cardTitle[lang]}</h2>
          <p className="text-xl leading-relaxed max-w-[500px]" style={{ color: "#a0a0a5" }}>{texts.cardDesc[lang]}</p>
          <a
            href="#"
            className="mt-6 inline-flex items-center gap-3 px-12 py-6 rounded-[20px] font-[950] uppercase tracking-[2px] no-underline transition-all duration-500 hover:scale-105 hover:-translate-y-1"
            style={{ background: "#5865f2", color: "#fff", boxShadow: "0 20px 40px rgba(88,101,242,0.3)" }}
          >
            <Shield size={20} />
            {texts.cardCta[lang]}
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[900px] mx-auto mb-28 px-6 relative z-10">
        <h2 className="text-[2.5rem] font-[900] text-center mb-14 tracking-tight">{texts.faqTitle[lang]}</h2>
        {texts.faqs.map((faq, i) => (
          <FAQItem key={i} q={faq.q[lang]} a={faq.a[lang]} />
        ))}
      </section>

      {/* Footer CTA */}
      <section
        className="py-24 px-6 text-center flex flex-col items-center relative z-10"
        style={{ background: "radial-gradient(circle at 50% 100%, rgba(255,94,0,0.15) 0%, transparent 70%)" }}
      >
        <h2 className="text-[2rem] font-[950] mb-8 tracking-tight">{texts.footerTitle[lang]}</h2>
        <a
          href="#"
          className="inline-flex items-center gap-3 px-10 py-5 rounded-[20px] font-[950] uppercase tracking-[2px] no-underline transition-all duration-500 hover:-translate-y-2 mb-10"
          style={{ background: "#5865f2", color: "#fff", boxShadow: "0 20px 40px rgba(88,101,242,0.3)" }}
        >
          {texts.cardCta[lang]}
        </a>
        <Link to="/" className="inline-flex items-center gap-2.5 font-bold text-sm uppercase tracking-wider no-underline transition-all duration-300" style={{ color: "#a0a0a5" }}>
          <ArrowLeft size={18} />
          {texts.footerBack[lang]}
        </Link>
      </section>
    </div>
  );
};

export default Support;
